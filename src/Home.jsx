import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingCart, Users, Store, TrendingUp, 
  HelpCircle, LogOut, Plus, Search, Bell, X, Edit3 
} from 'lucide-react';

const Home = () => {
  const location = useLocation();
  const state = location.state; 
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [createType, setCreateType] = useState(''); 
  const [formData, setFormData] = useState({ name: '', price: '', info: '', login: '', pass: '', image: '' });

  // LocalStorage dan ma'lumotlarni olish
  const [mentors, setMentors] = useState(() => {
    const saved = localStorage.getItem('duka_mentors');
    return saved ? JSON.parse(saved) : [];
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('duka_products');
    return saved ? JSON.parse(saved) : [];
  });

  // Dinamik hisob-kitoblar
  const totalIncome = products.reduce((acc, curr) => acc + (Number(curr.price) || 0), 0);
  const totalCustomers = mentors.length;

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem('duka_mentors', JSON.stringify(mentors));
    localStorage.setItem('duka_products', JSON.stringify(products));
  }, [mentors, products]);

  const filteredMentors = mentors.filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleFile = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => setFormData({...formData, image: reader.result});
    if (file) reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!formData.name || !formData.image) return alert("Rasm va Ismni kiriting!");
    if (createType === 'mentor' && (!formData.login || !formData.pass)) return alert("Login va parolni kiriting!");

    if (createType === 'mentor') setMentors([...mentors, { ...formData, id: Date.now() }]);
    else setProducts([...products, { ...formData, id: Date.now() }]);
    
    setIsModalOpen(false);
    setCreateType('');
    setFormData({ name: '', price: '', info: '', login: '', pass: '', image: '' });
  };

  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' }}>
        <div style={{ width: '50px', height: '50px', border: '5px solid #F3F3F3', borderTop: '5px solid #27AE60', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F4F4F4', fontFamily: "'Inter', sans-serif", color: '#1A1D1F' }}>
      
      {/* SIDEBAR */}
      <aside style={{ width: '260px', backgroundColor: '#fff', borderRight: '1px solid #EAEAEA', display: 'flex', flexDirection: 'column', padding: '24px', position: 'fixed', height: '100vh', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px' }}>
          <div style={{ width: '32px', height: '32px', backgroundColor: '#27AE60', borderRadius: '50%' }}></div>
          <span style={{ fontSize: '24px', fontWeight: '800' }}>Duka</span>
        </div>
        
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Link to="/home" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', backgroundColor: '#F4F4F4', color: '#1A1D1F', fontWeight: '600', textDecoration: 'none' }}>
            <LayoutDashboard size={20}/> Home
          </Link>
          <Link to="/products" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: '#6F767E', textDecoration: 'none' }}>
            <ShoppingCart size={20}/> Products
          </Link>
          <Link to="/customers" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: '#6F767E', textDecoration: 'none' }}>
            <Users size={20}/> Customers
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: '#6F767E', cursor: 'pointer' }}><Store size={20}/> Shop</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: '#6F767E', cursor: 'pointer' }}><TrendingUp size={20}/> Income</div>
        </nav>

        <div style={{ marginTop: 'auto', borderTop: '1px solid #F4F4F4', paddingTop: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', color: '#6F767E' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><HelpCircle size={20}/> Help</div>
            <span style={{ backgroundColor: '#CFE7D8', color: '#27AE60', padding: '2px 8px', borderRadius: '10px', fontSize: '12px', fontWeight: 'bold' }}>8</span>
          </div>
          
          {/* PROFILE BUTTON */}
          <div onClick={() => navigate('/', { state: state })} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: '#6F767E', cursor: 'pointer' }}>
            <Users size={20}/> LogOut
          </div>

          {/* LOGOUT BUTTON */}
          <div onClick={() => navigate('/login')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: '#6F767E', cursor: 'pointer' }}>
            <LogOut size={20}/> Logout
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, marginLeft: '260px', padding: '30px' }}>
        
        {/* HEADER */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#fff', borderRadius: '12px', padding: '0 15px', width: '450px', border: '1px solid #EAEAEA', marginLeft: "20px" }}>
            <Search size={18} color="#6F767E" />
            <input 
              style={{ width: '100%', backgroundColor: 'transparent', border: 'none', padding: '14px 12px', outline: 'none', fontSize: '14px' }} 
              placeholder="Search or type a command" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <button onClick={() => setIsModalOpen(true)} style={{ backgroundColor: '#3772FF', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 22px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <Plus size={18}/> Create
            </button>
            <Bell size={22} color="#1A1D1F" />
            <Edit3 size={22} color="#1A1D1F" />
            <img src={state?.userImage || 'https://www.w3schools.com/howto/img_avatar.png'} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} alt="Admin" />
          </div>
        </header>

        <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '24px', marginLeft: "25px" }}>Dashboard</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* OVERVIEW */}
            <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontWeight: 'bold' }}>Overview</h3>
                <select style={{ border: '1px solid #EAEAEA', borderRadius: '8px', padding: '5px 10px', fontSize: '12px' }}><option>All Time</option></select>
              </div>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '30px' }}>
                <div style={{ flex: 1, backgroundColor: '#FBFBFB', padding: '20px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', border: '1px solid #F0F0F0' }}>
                  <div><p style={{ color: '#6F767E', fontSize: '14px' }}>Customers</p><h2 style={{ fontSize: '24px', fontWeight: '800' }}>{totalCustomers.toLocaleString()}</h2></div>
                  <div style={{ backgroundColor: '#E2F5EA', color: '#27AE60', height: '24px', padding: '0 10px', borderRadius: '12px', fontWeight: 'bold', fontSize: '12px' }}>8%</div>
                </div>
                <div style={{ flex: 1, backgroundColor: '#FBFBFB', padding: '20px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', border: '1px solid #F0F0F0' }}>
                  <div><p style={{ color: '#6F767E', fontSize: '14px' }}>Income</p><h2 style={{ fontSize: '24px', fontWeight: '800' }}>${totalIncome.toLocaleString()}</h2></div>
                  <div style={{ backgroundColor: '#E2F5EA', color: '#27AE60', height: '24px', padding: '0 10px', borderRadius: '12px', fontWeight: 'bold', fontSize: '12px' }}>8%</div>
                </div>
              </div>
              
              <p style={{marginBottom: '20px', fontSize: '14px'}}>Welcome to our <b>new online experience</b></p>
              <div style={{ display: 'flex', gap: '32px' }}>
                {filteredMentors.slice(0, 4).map(m => (
                  <div key={m.id} style={{ textAlign: 'center' }}>
                    <img src={m.image} style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover' }} />
                    <p style={{ fontSize: '12px', fontWeight: '600', marginTop: '10px' }}>{m.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CHART */}
            <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ fontWeight: 'bold' }}>Total Income</h3>
                <select style={{ border: '1px solid #EAEAEA', borderRadius: '8px', padding: '5px 10px', fontSize: '12px' }}><option>All Time</option></select>
              </div>
              <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
                {[40, 70, 45, 90, 65, 30, 80, 50, 60, 85, 40, 95].map((h, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                    <div style={{ height: `${h}%`, width: '100%', backgroundColor: '#3772FF', borderRadius: '4px' }}></div>
                    <span style={{ fontSize: '10px', color: '#999', marginTop: '8px' }}>{['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* POPULAR PRODUCTS */}
            <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '16px' }}>
              <h3 style={{ marginBottom: '20px', fontWeight: 'bold' }}>Popular Products</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {filteredProducts.slice(0, 4).map(p => (
                  <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <img src={p.image} style={{ width: '44px', height: '44px', borderRadius: '10px', objectFit: 'cover' }} />
                      <div><p style={{ fontSize: '14px', fontWeight: 'bold', margin: 0 }}>{p.name}</p><p style={{ fontSize: '12px', color: '#6F767E', margin: 0 }}>UI Kit</p></div>
                    </div>
                    <p style={{ fontWeight: 'bold', fontSize: '14px' }}>${p.price}</p>
                  </div>
                ))}
              </div>
              <button style={{ width: '100%', marginTop: '20px', padding: '12px', borderRadius: '12px', border: '1px solid #EAEAEA', backgroundColor: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>All Products</button>
            </div>

            {/* COMMENTS */}
            <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '16px' }}>
              <h3 style={{ marginBottom: '15px', fontWeight: 'bold' }}>Comments</h3>
              <p style={{ fontSize: '13px', color: '#6F767E', lineHeight: '1.6' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* MODAL */}
      {isModalOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '32px', width: '400px', position: 'relative' }}>
            <button onClick={() => {setIsModalOpen(false); setCreateType('')}} style={{ position: 'absolute', top: '24px', right: '24px', border: 'none', background: 'none', cursor: 'pointer' }}><X color="#6F767E"/></button>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '24px' }}>Create New</h2>
            {!createType ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button onClick={() => setCreateType('mentor')} style={{ padding: '16px', borderRadius: '14px', border: '1px solid #F0F0F0', textAlign: 'left', fontWeight: 'bold', cursor: 'pointer', backgroundColor: '#fff' }}>Add Mentor</button>
                <button onClick={() => setCreateType('product')} style={{ padding: '16px', borderRadius: '14px', border: '1px solid #F0F0F0', textAlign: 'left', fontWeight: 'bold', cursor: 'pointer', backgroundColor: '#fff' }}>Add Product</button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div onClick={() => fileInputRef.current.click()} style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#F4F4F4', margin: '0 auto', cursor: 'pointer', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed #ccc' }}>
                  {formData.image ? <img src={formData.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Plus color="#6F767E"/>}
                </div>
                <input type="file" ref={fileInputRef} hidden onChange={handleFile} accept="image/*" />
                <input style={{ padding: '12px', borderRadius: '10px', border: '1px solid #F0F0F0', outline: 'none' }} placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                {createType === 'mentor' ? (
                  <>
                    <input style={{ padding: '12px', borderRadius: '10px', border: '1px solid #F0F0F0', outline: 'none' }} placeholder="Login" value={formData.login} onChange={(e) => setFormData({...formData, login: e.target.value})} />
                    <input style={{ padding: '12px', borderRadius: '10px', border: '1px solid #F0F0F0', outline: 'none' }} placeholder="Password" type="password" value={formData.pass} onChange={(e) => setFormData({...formData, pass: e.target.value})} />
                  </>
                ) : (
                  <input style={{ padding: '12px', borderRadius: '10px', border: '1px solid #F0F0F0', outline: 'none' }} placeholder="Price ($)" type="number" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                )}
                <button onClick={handleSave} style={{ padding: '14px', backgroundColor: '#3772FF', color: '#fff', border: 'none', borderRadius: '14px', fontWeight: 'bold', cursor: 'pointer' }}>Save</button>
                <button onClick={() => setCreateType('')} style={{ color: '#6F767E', background: 'none', border: 'none', cursor: 'pointer' }}>Back</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;