import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Plus } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [imageBase64, setImageBase64] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  // Rasmni tanlash va uni Base64 formatiga o'tkazish
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result); // Mana shu yerda rasm string formatiga aylanadi
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Login: admin, Parol: 123456
    if (username === 'admin' && password === '123456') {
      // Home sahifasiga login va rasm ma'lumotlarini yuboramiz
      navigate('/home', { 
        state: { 
          userImage: imageBase64, 
          name: username 
        } 
      });
    } else {
      alert("Xato! Login: admin, Parol: 123456 bo'lishi kerak.");
    }
  };

  // Inline CSS (Hech narsani buzmaslik uchun bitta ob'ektda)
  const s = {
    wrapper: {
      height: '100vh',
      width: '100vw',
      background: 'radial-gradient(circle at center, #6a3070 0%, #2a1b41 50%, #212754 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: 0,
      overflow: 'hidden'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(15px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '40px',
      padding: '40px',
      width: '320px',
      textAlign: 'center',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
    },
    avatarBox: {
      width: '90px',
      height: '90px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.1)',
      margin: '0 auto 30px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid rgba(255, 255, 255, 0.3)',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden',
    },
    inputLine: {
      position: 'relative',
      borderBottom: '1px solid rgba(255, 255, 255, 0.4)',
      marginBottom: '20px',
    },
    field: {
      background: 'transparent',
      border: 'none',
      outline: 'none',
      width: '100%',
      padding: '10px 10px 10px 30px',
      color: 'white',
      fontSize: '14px',
    },
    icon: {
      position: 'absolute',
      left: '0',
      top: '10px',
      color: 'rgba(255, 255, 255, 0.6)',
    },
    btn: {
      width: '100%',
      padding: '12px',
      borderRadius: '25px',
      border: 'none',
      background: 'linear-gradient(to right, #4a148c, #3949ab)',
      color: 'white',
      fontWeight: 'bold',
      marginTop: '20px',
      cursor: 'pointer',
      letterSpacing: '1px'
    }
  };

  return (
    <div style={s.wrapper}>
      <div style={s.card}>
        
        {/* Rasm qo'shish qismi */}
        <div style={s.avatarBox} onClick={() => fileInputRef.current.click()}>
          {imageBase64 ? (
            <img src={imageBase64} alt="User" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <>
              <User size={45} color="rgba(255,255,255,0.4)" />
              <div style={{ position: 'absolute', bottom: '5px', right: '5px', background: '#3949ab', borderRadius: '50%', padding: '2px' }}>
                <Plus size={14} color="white" />
              </div>
            </>
          )}
        </div>

        {/* Yashirin fayl tanlagich */}
        <input 
          type="file" 
          ref={fileInputRef} 
          hidden 
          accept="image/*" 
          onChange={handleImageChange} 
        />

        <form onSubmit={handleSubmit}>
          <div style={s.inputLine}>
            <Mail size={16} style={s.icon} />
            <input 
              type="text" 
              placeholder="Email ID" 
              style={s.field}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required 
            />
          </div>

          <div style={s.inputLine}>
            <Lock size={16} style={s.icon} />
            <input 
              type="password" 
              placeholder="Password" 
              style={s.field}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }}>
            <label style={{ cursor: 'pointer' }}><input type="checkbox" /> Remember me</label>
            <span style={{ cursor: 'pointer' }}>Forgot Password?</span>
          </div>

          <button type="submit" style={s.btn}>LOGIN</button>
        </form>
      </div>
    </div>
  );
};

export default Login;