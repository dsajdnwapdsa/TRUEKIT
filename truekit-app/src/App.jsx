import React, { useState, useEffect } from 'react';
import { Heart, Leaf, Users, Award, Truck, Plus, Search, Menu, X, Star, ArrowRight, TreePine, ShoppingBag, MessageCircle, TrendingUp, Package, Clock, CheckCircle, Gift, Bus } from 'lucide-react';

// Datos iniciales
const INITIAL_ITEMS = [
  { id: 1, name: 'Zapatillas Nike Air', category: 'ropa', value: 45, image: '👟', user: 'María G.', userId: 2, description: 'Poco uso, talla 38' },
  { id: 2, name: 'Sudadera Adidas', category: 'ropa', value: 30, image: '👕', user: 'Carlos M.', userId: 3, description: 'Nueva, talla M' },
  { id: 3, name: 'Mochila Eastpak', category: 'accesorios', value: 35, image: '🎒', user: 'Laura P.', userId: 4, description: 'Buen estado' },
  { id: 4, name: 'Bicicleta montaña', category: 'deportes', value: 120, image: '🚴', user: 'Pedro R.', userId: 5, description: 'Frenos nuevos' },
  { id: 5, name: 'PlayStation 4', category: 'electrónica', value: 150, image: '🎮', user: 'Ana S.', userId: 6, description: 'Con 2 mandos' },
  { id: 6, name: 'Guitarra acústica', category: 'música', value: 80, image: '🎸', user: 'Miguel A.', userId: 7, description: 'Yamaha, excelente sonido' },
  { id: 7, name: 'Cafetera Nespresso', category: 'hogar', value: 60, image: '☕', user: 'Isabel F.', userId: 8, description: 'Como nueva' },
  { id: 8, name: 'Patinete eléctrico', category: 'movilidad', value: 200, image: '🛴', user: 'Javier L.', userId: 9, description: 'Xiaomi, 25km autonomía' }
];

const CAMPAIGN_SERVICES = [
  { id: 101, name: 'Clases de guitarra', category: 'educación', value: 25, image: '🎸', user: 'Miguel A.', userId: 7, description: '5 clases grupales', duration: '3 días' },
  { id: 102, name: 'Diseño gráfico', category: 'servicios', value: 40, image: '🎨', user: 'Sara D.', userId: 10, description: 'Logo + tarjetas', duration: '5 días' },
  { id: 103, name: 'Taller cocina vegana', category: 'talleres', value: 30, image: '🥗', user: 'Carmen V.', userId: 11, description: '3 recetas sostenibles', duration: '2 días' },
  { id: 104, name: 'Reparación bicicletas', category: 'servicios', value: 20, image: '🔧', user: 'Antonio M.', userId: 12, description: 'Ajuste completo', duration: '4 días' }
];

const BADGES = [
  { name: 'Novato', icon: '🌱', required: 0 },
  { name: 'Activo', icon: '🌿', required: 3 },
  { name: 'Comprometido', icon: '🌳', required: 10 },
  { name: 'Eco-Líder', icon: '🏆', required: 25 },
  { name: 'Leyenda Verde', icon: '👑', required: 50 }
];

export default function TrueKit() {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('login');
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [trueTokens, setTrueTokens] = useState(50);
  const [exchanges, setExchanges] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', category: 'ropa', value: 0, description: '' });
  const [notifications, setNotifications] = useState([]);
  const [showTransportModal, setShowTransportModal] = useState(false);

  // Cargar datos persistentes
  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = () => {
    try {
      const tokensData = localStorage.getItem('truekit_tokens');
      const exchangesData = localStorage.getItem('truekit_exchanges');
      if (tokensData) setTrueTokens(parseInt(tokensData));
      if (exchangesData) setExchanges(parseInt(exchangesData));
    } catch (error) {
      console.log('Datos nuevos de usuario');
    }
  };

  const saveUserData = (tokens, exch) => {
    try {
      localStorage.setItem('truekit_tokens', tokens.toString());
      localStorage.setItem('truekit_exchanges', exch.toString());
    } catch (error) {
      console.error('Error guardando datos');
    }
  };

  const login = (name) => {
    setCurrentUser({ id: 1, name, rating: 4.8, reviews: 12 });
    setView('home');
  };

  const getCurrentBadge = () => {
    return BADGES.filter(b => exchanges >= b.required).pop() || BADGES[0];
  };

  const publishItem = () => {
    if (!newItem.name || !newItem.value) return;

    const item = {
      id: Date.now(),
      ...newItem,
      image: getRandomEmoji(newItem.category),
      user: currentUser.name,
      userId: currentUser.id
    };

    setItems([item, ...items]);
    setNewItem({ name: '', category: 'ropa', value: 0, description: '' });
    setView('home');
    addNotification('¡Artículo publicado con éxito! 🎉');
  };

  const getRandomEmoji = (category) => {
    const emojis = {
      ropa: ['👕', '👖', '👗', '🧥'],
      accesorios: ['🎒', '👜', '🕶️', '⌚'],
      deportes: ['⚽', '🎾', '🏀', '🚴'],
      electrónica: ['📱', '💻', '🎮', '📷'],
      hogar: ['☕', '🪴', '🕯️', '🖼️'],
      música: ['🎸', '🎹', '🎤', '🎧']
    };
    const list = emojis[category] || ['📦'];
    return list[Math.floor(Math.random() * list.length)];
  };

  const makeExchange = (item, type = 'item') => {
    const valueDiff = item.value - (selectedItem?.value || 0);
    const newTokens = trueTokens + Math.abs(valueDiff);
    const newExchanges = exchanges + 1;

    setTrueTokens(newTokens);
    setExchanges(newExchanges);
    saveUserData(newTokens, newExchanges);

    if (type === 'campaign') {
      setTrueTokens(trueTokens - item.value);
      saveUserData(trueTokens - item.value, newExchanges);
    }

    setSelectedItem(null);
    addNotification(`¡Intercambio realizado! ${valueDiff > 0 ? `+${Math.abs(valueDiff)}` : ''} TrueTokens`);

    if (newExchanges % 5 === 0) {
      addNotification('🎖️ ¡Nueva insignia desbloqueada!');
    }
  };

  const addNotification = (message) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  const donateToBioAlverde = () => {
    const newTokens = trueTokens + 15;
    setTrueTokens(newTokens);
    saveUserData(newTokens, exchanges);
    addNotification('¡Gracias por tu donación a BioAlverde! +15 TrueTokens 💚');
  };

  const plantTree = () => {
    if (trueTokens >= 30) {
      const newTokens = trueTokens - 30;
      setTrueTokens(newTokens);
      saveUserData(newTokens, exchanges);
      addNotification('🌳 ¡Árbol plantado en Dos Hermanas! Gracias por tu contribución');
    }
  };

  const usePublicTransport = () => {
    const newTokens = trueTokens + 10;
    setTrueTokens(newTokens);
    saveUserData(newTokens, exchanges);
    setShowTransportModal(false);
    addNotification('🚌 ¡Bonificación por transporte sostenible! +10 TrueTokens');
  };

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // VISTAS
  const LoginView = () => (
    <div className="login-container">
      <div className="login-card">
        <div className="logo-section">
          <div className="logo-circle">
            <Leaf size={48} />
          </div>
          <h1 className="app-title">TRUEKIT</h1>
          <p className="tagline">El cambio justo</p>
        </div>

        <div className="mission-text">
          <p>Conecta • Transforma • Intercambia</p>
        </div>

        <div className="login-form">
          <input
            type="text"
            placeholder="Tu nombre"
            className="input-field"
            onKeyPress={(e) => {
              if (e.key === 'Enter' && e.target.value) {
                login(e.target.value);
              }
            }}
          />
          <button
            className="btn-primary"
            onClick={(e) => {
              const input = e.target.previousSibling;
              if (input.value) login(input.value);
            }}
          >
            Comenzar <ArrowRight size={18} />
          </button>
        </div>

        <div className="features-grid">
          <div className="feature">
            <Users size={24} />
            <span>Comunidad</span>
          </div>
          <div className="feature">
            <Leaf size={24} />
            <span>Sostenible</span>
          </div>
          <div className="feature">
            <Award size={24} />
            <span>Recompensas</span>
          </div>
        </div>
      </div>
    </div>
  );

  const HomeView = () => (
    <div className="home-view">
      <div className="search-bar">
        <Search size={20} />
        <input
          type="text"
          placeholder="Buscar productos o servicios..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="quick-stats">
        <div className="stat-card tokens">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <span className="stat-value">{trueTokens}</span>
            <span className="stat-label">TrueTokens</span>
          </div>
        </div>
        <div className="stat-card exchanges">
          <div className="stat-icon">🔄</div>
          <div className="stat-info">
            <span className="stat-value">{exchanges}</span>
            <span className="stat-label">Intercambios</span>
          </div>
        </div>
        <div className="stat-card badge">
          <div className="stat-icon">{getCurrentBadge().icon}</div>
          <div className="stat-info">
            <span className="stat-value">{getCurrentBadge().name}</span>
            <span className="stat-label">Nivel</span>
          </div>
        </div>
      </div>

      <div className="section-header">
        <h2>Artículos Disponibles</h2>
        <TrendingUp size={20} />
      </div>

      <div className="items-grid">
        {filteredItems.map(item => (
          <div key={item.id} className="item-card" onClick={() => setSelectedItem(item)}>
            <div className="item-image">{item.image}</div>
            <div className="item-details">
              <h3>{item.name}</h3>
              <p className="item-description">{item.description}</p>
              <div className="item-meta">
                <span className="item-user">👤 {item.user}</span>
                <span className="item-value">💰 {item.value} TT</span>
              </div>
            </div>
            <div className="item-category">{item.category}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const CampaignView = () => (
    <div className="campaign-view">
      <div className="campaign-header">
        <Clock size={24} />
        <h2>Servicios en Campaña</h2>
      </div>
      <p className="campaign-subtitle">Experiencias únicas por tiempo limitado</p>

      <div className="campaign-grid">
        {CAMPAIGN_SERVICES.map(service => (
          <div key={service.id} className="campaign-card">
            <div className="campaign-timer">⏱️ {service.duration} restantes</div>
            <div className="campaign-image">{service.image}</div>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <div className="campaign-footer">
              <span className="campaign-user">por {service.user}</span>
              <button
                className="btn-campaign"
                onClick={() => {
                  if (trueTokens >= service.value) {
                    makeExchange(service, 'campaign');
                  } else {
                    addNotification('No tienes suficientes TrueTokens');
                  }
                }}
                disabled={trueTokens < service.value}
              >
                {service.value} TT
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const CollaborationsView = () => (
    <div className="collaborations-view">
      <h2>Colaboraciones Locales</h2>

      <div className="collab-card bioalverde">
        <div className="collab-header">
          <ShoppingBag size={32} />
          <div>
            <h3>BioAlverde Montequinto</h3>
            <p>Inserción sociolaboral y consumo justo</p>
          </div>
        </div>
        <p className="collab-description">
          Dona ropa o productos a BioAlverde y recibe TrueTokens mientras apoyas a personas en riesgo de exclusión social.
        </p>
        <button className="btn-collab" onClick={donateToBioAlverde}>
          Hacer donación <Gift size={18} />
        </button>
      </div>

      <div className="collab-card tree">
        <div className="collab-header">
          <TreePine size={32} />
          <div>
            <h3>Planta un Árbol</h3>
            <p>El pulmón de Dos Hermanas</p>
          </div>
        </div>
        <p className="collab-description">
          En colaboración con el Ayuntamiento. Usa tus créditos para plantar árboles en espacios públicos de la ciudad.
        </p>
        <div className="tree-impact">
          <div className="impact-item">🌍 Reduce CO₂</div>
          <div className="impact-item">💚 Mejora el entorno</div>
          <div className="impact-item">🌱 Legado verde</div>
        </div>
        <button
          className="btn-collab tree-btn"
          onClick={plantTree}
          disabled={trueTokens < 30}
        >
          Plantar árbol (30 TT) <TreePine size={18} />
        </button>
      </div>

      <div className="collab-card transport">
        <div className="collab-header">
          <Bus size={32} />
          <div>
            <h3>Movilidad Sostenible</h3>
            <p>Premio al transporte responsable</p>
          </div>
        </div>
        <p className="collab-description">
          Muestra tu ticket de transporte público al cerrar intercambios presenciales y recibe bonificación.
        </p>
        <button className="btn-collab" onClick={() => setShowTransportModal(true)}>
          Registrar viaje <Bus size={18} />
        </button>
      </div>
    </div>
  );

  const PublishView = () => (
    <div className="publish-view">
      <h2>Publica tu Artículo</h2>
      <p className="publish-subtitle">Completa el cuestionario para tasar tu objeto</p>

      <div className="publish-form">
        <div className="form-group">
          <label>Nombre del artículo</label>
          <input
            type="text"
            placeholder="ej: Zapatillas Nike Air"
            value={newItem.name}
            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Categoría</label>
          <select
            value={newItem.category}
            onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
          >
            <option value="ropa">Ropa</option>
            <option value="accesorios">Accesorios</option>
            <option value="deportes">Deportes</option>
            <option value="electrónica">Electrónica</option>
            <option value="hogar">Hogar</option>
            <option value="música">Música</option>
          </select>
        </div>

        <div className="form-group">
          <label>Valor estimado (TrueTokens)</label>
          <input
            type="number"
            placeholder="0"
            value={newItem.value || ''}
            onChange={(e) => setNewItem({ ...newItem, value: parseInt(e.target.value) || 0 })}
          />
          <small>Se calculará según estado y categoría</small>
        </div>

        <div className="form-group">
          <label>Descripción</label>
          <textarea
            placeholder="Estado, características especiales..."
            value={newItem.description}
            onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
            rows="3"
          />
        </div>

        <button className="btn-publish" onClick={publishItem}>
          Publicar Artículo <Plus size={20} />
        </button>
      </div>
    </div>
  );

  const ProfileView = () => (
    <div className="profile-view">
      <div className="profile-header">
        <div className="profile-avatar">
          {currentUser?.name.charAt(0).toUpperCase()}
        </div>
        <div className="profile-info">
          <h2>{currentUser?.name}</h2>
          <div className="profile-rating">
            <Star size={16} fill="currentColor" />
            <span>{currentUser?.rating} ({currentUser?.reviews} reseñas)</span>
          </div>
        </div>
      </div>

      <div className="profile-stats">
        <div className="profile-stat">
          <span className="stat-number">{trueTokens}</span>
          <span className="stat-text">TrueTokens</span>
        </div>
        <div className="profile-stat">
          <span className="stat-number">{exchanges}</span>
          <span className="stat-text">Intercambios</span>
        </div>
        <div className="profile-stat">
          <span className="stat-number">{items.filter(i => i.userId === currentUser?.id).length}</span>
          <span className="stat-text">Publicados</span>
        </div>
      </div>

      <div className="badges-section">
        <h3>Tus Insignias</h3>
        <div className="badges-grid">
          {BADGES.map(badge => (
            <div
              key={badge.name}
              className={`badge-item ${exchanges >= badge.required ? 'unlocked' : 'locked'}`}
            >
              <div className="badge-icon">{badge.icon}</div>
              <div className="badge-name">{badge.name}</div>
              {exchanges < badge.required && (
                <div className="badge-progress">{badge.required - exchanges} más</div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="impact-section">
        <h3>Tu Impacto Ambiental</h3>
        <div className="impact-grid">
          <div className="impact-card">
            <Leaf size={24} />
            <span>{exchanges * 2.5} kg CO₂ evitados</span>
          </div>
          <div className="impact-card">
            <Package size={24} />
            <span>{exchanges} objetos reutilizados</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="truekit-app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Space+Mono:wght@400;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .truekit-app {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f3e8 0%, #e8f0e3 100%);
          font-family: 'Space Mono', monospace;
          color: #2d3e1f;
          position: relative;
        }

        /* Login View */
        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: 
            radial-gradient(circle at 20% 80%, rgba(139, 195, 74, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 193, 7, 0.1) 0%, transparent 50%),
            linear-gradient(135deg, #f5f3e8 0%, #e8f0e3 100%);
        }

        .login-card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border-radius: 24px;
          padding: 48px 32px;
          max-width: 440px;
          width: 100%;
          box-shadow: 
            0 20px 60px rgba(45, 62, 31, 0.12),
            0 0 0 1px rgba(139, 195, 74, 0.1);
          border: 2px solid rgba(139, 195, 74, 0.2);
        }

        .logo-section {
          text-align: center;
          margin-bottom: 32px;
        }

        .logo-circle {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #8bc34a, #689f38);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          color: white;
          box-shadow: 0 8px 24px rgba(139, 195, 74, 0.3);
        }

        .app-title {
          font-family: 'Libre Baskerville', serif;
          font-size: 36px;
          font-weight: 700;
          color: #2d3e1f;
          margin-bottom: 8px;
          letter-spacing: 2px;
        }

        .tagline {
          font-size: 14px;
          color: #689f38;
          text-transform: uppercase;
          letter-spacing: 3px;
          font-weight: 700;
        }

        .mission-text {
          text-align: center;
          margin-bottom: 32px;
          padding: 16px;
          background: rgba(139, 195, 74, 0.08);
          border-radius: 12px;
          border: 1px dashed rgba(139, 195, 74, 0.3);
        }

        .mission-text p {
          font-size: 15px;
          color: #558b2f;
          font-weight: 400;
        }

        .login-form {
          margin-bottom: 32px;
        }

        .input-field {
          width: 100%;
          padding: 16px 20px;
          border: 2px solid rgba(139, 195, 74, 0.2);
          border-radius: 12px;
          font-family: 'Space Mono', monospace;
          font-size: 15px;
          margin-bottom: 16px;
          background: white;
          transition: all 0.3s ease;
        }

        .input-field:focus {
          outline: none;
          border-color: #8bc34a;
          box-shadow: 0 0 0 4px rgba(139, 195, 74, 0.1);
        }

        .btn-primary {
          width: 100%;
          padding: 16px;
          background: linear-gradient(135deg, #8bc34a, #689f38);
          color: white;
          border: none;
          border-radius: 12px;
          font-family: 'Space Mono', monospace;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(139, 195, 74, 0.3);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(139, 195, 74, 0.4);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .feature {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 16px;
          background: rgba(139, 195, 74, 0.05);
          border-radius: 12px;
          color: #558b2f;
          font-size: 12px;
          font-weight: 700;
        }

        /* Header */
        .app-header {
          background: linear-gradient(135deg, #8bc34a, #689f38);
          padding: 16px 20px;
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .header-title {
          font-family: 'Libre Baskerville', serif;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .menu-btn {
          background: rgba(255, 255, 255, 0.2);
          border: none;
          color: white;
          padding: 8px;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .menu-btn:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        /* Navigation */
        .nav-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 200;
          animation: fadeIn 0.3s ease;
        }

        .nav-menu {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 300px;
          background: white;
          box-shadow: -4px 0 24px rgba(0, 0, 0, 0.2);
          z-index: 201;
          padding: 24px;
          animation: slideInRight 0.3s ease;
          overflow-y: auto;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        .nav-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          padding-bottom: 16px;
          border-bottom: 2px solid rgba(139, 195, 74, 0.2);
        }

        .nav-title {
          font-family: 'Libre Baskerville', serif;
          font-size: 20px;
          color: #2d3e1f;
        }

        .close-btn {
          background: none;
          border: none;
          color: #2d3e1f;
          padding: 4px;
          cursor: pointer;
          display: flex;
        }

        .nav-items {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .nav-item {
          padding: 16px;
          background: transparent;
          border: none;
          border-radius: 12px;
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          font-weight: 700;
          color: #2d3e1f;
          cursor: pointer;
          text-align: left;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: all 0.3s ease;
        }

        .nav-item:hover, .nav-item.active {
          background: rgba(139, 195, 74, 0.1);
          color: #558b2f;
        }

        /* Main Content */
        .main-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 24px 20px;
        }

        /* Home View */
        .search-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 20px;
          background: white;
          border-radius: 16px;
          margin-bottom: 24px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          border: 2px solid rgba(139, 195, 74, 0.1);
        }

        .search-bar input {
          flex: 1;
          border: none;
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #2d3e1f;
        }

        .search-bar input:focus {
          outline: none;
        }

        .quick-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 16px;
          margin-bottom: 32px;
        }

        .stat-card {
          background: white;
          border-radius: 16px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          border: 2px solid rgba(139, 195, 74, 0.1);
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
        }

        .stat-icon {
          font-size: 32px;
        }

        .stat-info {
          display: flex;
          flex-direction: column;
        }

        .stat-value {
          font-size: 24px;
          font-weight: 700;
          color: #2d3e1f;
        }

        .stat-label {
          font-size: 11px;
          color: #689f38;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .section-header h2 {
          font-family: 'Libre Baskerville', serif;
          font-size: 24px;
          color: #2d3e1f;
        }

        .items-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }

        .item-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          border: 2px solid rgba(139, 195, 74, 0.1);
          position: relative;
        }

        .item-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
          border-color: #8bc34a;
        }

        .item-image {
          width: 100%;
          height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 80px;
          background: linear-gradient(135deg, rgba(139, 195, 74, 0.1), rgba(255, 193, 7, 0.1));
        }

        .item-details {
          padding: 16px;
        }

        .item-details h3 {
          font-size: 16px;
          font-weight: 700;
          margin-bottom: 8px;
          color: #2d3e1f;
        }

        .item-description {
          font-size: 12px;
          color: #689f38;
          margin-bottom: 12px;
        }

        .item-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 11px;
        }

        .item-user {
          color: #558b2f;
        }

        .item-value {
          background: rgba(139, 195, 74, 0.15);
          padding: 4px 12px;
          border-radius: 20px;
          font-weight: 700;
          color: #558b2f;
        }

        .item-category {
          position: absolute;
          top: 12px;
          right: 12px;
          background: rgba(255, 255, 255, 0.95);
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 700;
          color: #558b2f;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        /* Campaign View */
        .campaign-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 8px;
        }

        .campaign-header h2 {
          font-family: 'Libre Baskerville', serif;
          font-size: 28px;
          color: #2d3e1f;
        }

        .campaign-subtitle {
          color: #689f38;
          margin-bottom: 24px;
          font-size: 14px;
        }

        .campaign-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }

        .campaign-card {
          background: white;
          border-radius: 16px;
          padding: 20px;
          position: relative;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          border: 2px solid rgba(255, 193, 7, 0.3);
          transition: all 0.3s ease;
        }

        .campaign-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
          border-color: #ffc107;
        }

        .campaign-timer {
          position: absolute;
          top: 12px;
          right: 12px;
          background: rgba(255, 193, 7, 0.2);
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 700;
          color: #f57c00;
        }

        .campaign-image {
          font-size: 64px;
          text-align: center;
          margin: 20px 0;
        }

        .campaign-card h3 {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 8px;
          color: #2d3e1f;
        }

        .campaign-card p {
          font-size: 13px;
          color: #689f38;
          margin-bottom: 16px;
        }

        .campaign-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 16px;
          border-top: 1px dashed rgba(139, 195, 74, 0.2);
        }

        .campaign-user {
          font-size: 11px;
          color: #558b2f;
        }

        .btn-campaign {
          background: linear-gradient(135deg, #ffc107, #ff9800);
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 20px;
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-campaign:hover:not(:disabled) {
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(255, 193, 7, 0.4);
        }

        .btn-campaign:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* Collaborations View */
        .collaborations-view h2 {
          font-family: 'Libre Baskerville', serif;
          font-size: 28px;
          color: #2d3e1f;
          margin-bottom: 24px;
        }

        .collab-card {
          background: white;
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 20px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          border: 2px solid rgba(139, 195, 74, 0.2);
        }

        .collab-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 16px;
        }

        .collab-header h3 {
          font-size: 20px;
          font-weight: 700;
          color: #2d3e1f;
        }

        .collab-header p {
          font-size: 12px;
          color: #689f38;
        }

        .collab-description {
          font-size: 14px;
          color: #558b2f;
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .tree-impact {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 20px;
        }

        .impact-item {
          background: rgba(139, 195, 74, 0.1);
          padding: 12px;
          border-radius: 12px;
          text-align: center;
          font-size: 12px;
          color: #558b2f;
          font-weight: 700;
        }

        .btn-collab {
          background: linear-gradient(135deg, #8bc34a, #689f38);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 12px;
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          width: fit-content;
        }

        .btn-collab:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(139, 195, 74, 0.4);
        }

        .btn-collab:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .tree-btn {
          background: linear-gradient(135deg, #4caf50, #388e3c);
        }

        /* Publish View */
        .publish-view h2 {
          font-family: 'Libre Baskerville', serif;
          font-size: 28px;
          color: #2d3e1f;
          margin-bottom: 8px;
        }

        .publish-subtitle {
          color: #689f38;
          margin-bottom: 24px;
          font-size: 14px;
        }

        .publish-form {
          background: white;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          border: 2px solid rgba(139, 195, 74, 0.2);
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #2d3e1f;
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid rgba(139, 195, 74, 0.2);
          border-radius: 12px;
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #2d3e1f;
          background: white;
          transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #8bc34a;
          box-shadow: 0 0 0 4px rgba(139, 195, 74, 0.1);
        }

        .form-group small {
          display: block;
          margin-top: 4px;
          font-size: 11px;
          color: #689f38;
        }

        .btn-publish {
          width: 100%;
          padding: 16px;
          background: linear-gradient(135deg, #8bc34a, #689f38);
          color: white;
          border: none;
          border-radius: 12px;
          font-family: 'Space Mono', monospace;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.3s ease;
        }

        .btn-publish:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(139, 195, 74, 0.4);
        }

        /* Profile View */
        .profile-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 32px;
          background: white;
          padding: 24px;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          border: 2px solid rgba(139, 195, 74, 0.2);
        }

        .profile-avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8bc34a, #689f38);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          font-weight: 700;
          font-family: 'Libre Baskerville', serif;
          box-shadow: 0 4px 12px rgba(139, 195, 74, 0.3);
        }

        .profile-info h2 {
          font-family: 'Libre Baskerville', serif;
          font-size: 24px;
          color: #2d3e1f;
          margin-bottom: 8px;
        }

        .profile-rating {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #ffc107;
          font-size: 14px;
        }

        .profile-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 32px;
        }

        .profile-stat {
          background: white;
          padding: 24px;
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          border: 2px solid rgba(139, 195, 74, 0.2);
        }

        .stat-number {
          display: block;
          font-size: 32px;
          font-weight: 700;
          color: #2d3e1f;
          margin-bottom: 8px;
        }

        .stat-text {
          font-size: 11px;
          color: #689f38;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .badges-section {
          background: white;
          padding: 24px;
          border-radius: 16px;
          margin-bottom: 32px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          border: 2px solid rgba(139, 195, 74, 0.2);
        }

        .badges-section h3 {
          font-family: 'Libre Baskerville', serif;
          font-size: 20px;
          color: #2d3e1f;
          margin-bottom: 20px;
        }

        .badges-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
          gap: 16px;
        }

        .badge-item {
          text-align: center;
          padding: 16px;
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .badge-item.unlocked {
          background: rgba(139, 195, 74, 0.15);
        }

        .badge-item.locked {
          background: rgba(0, 0, 0, 0.05);
          opacity: 0.5;
        }

        .badge-icon {
          font-size: 40px;
          margin-bottom: 8px;
        }

        .badge-name {
          font-size: 11px;
          font-weight: 700;
          color: #558b2f;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .badge-progress {
          font-size: 10px;
          color: #689f38;
          margin-top: 4px;
        }

        .impact-section {
          background: white;
          padding: 24px;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          border: 2px solid rgba(139, 195, 74, 0.2);
        }

        .impact-section h3 {
          font-family: 'Libre Baskerville', serif;
          font-size: 20px;
          color: #2d3e1f;
          margin-bottom: 20px;
        }

        .impact-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .impact-card {
          background: rgba(139, 195, 74, 0.1);
          padding: 20px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
          color: #558b2f;
          font-size: 14px;
          font-weight: 700;
        }

        /* Modals */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 300;
          padding: 20px;
          animation: fadeIn 0.3s ease;
        }

        .modal-content {
          background: white;
          border-radius: 24px;
          padding: 32px;
          max-width: 500px;
          width: 100%;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: scaleIn 0.3s ease;
        }

        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .modal-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .modal-header h3 {
          font-family: 'Libre Baskerville', serif;
          font-size: 24px;
          color: #2d3e1f;
        }

        .modal-body {
          margin-bottom: 24px;
        }

        .modal-body p {
          font-size: 14px;
          color: #558b2f;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .modal-image {
          font-size: 80px;
          text-align: center;
          margin: 20px 0;
        }

        .exchange-info {
          background: rgba(139, 195, 74, 0.1);
          padding: 16px;
          border-radius: 12px;
          margin-bottom: 20px;
        }

        .exchange-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          font-size: 14px;
        }

        .exchange-row:last-child {
          margin-bottom: 0;
          padding-top: 12px;
          border-top: 2px dashed rgba(139, 195, 74, 0.3);
          font-weight: 700;
          color: #558b2f;
        }

        .modal-actions {
          display: flex;
          gap: 12px;
        }

        .modal-actions button {
          flex: 1;
          padding: 14px;
          border: none;
          border-radius: 12px;
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-cancel {
          background: rgba(0, 0, 0, 0.05);
          color: #2d3e1f;
        }

        .btn-cancel:hover {
          background: rgba(0, 0, 0, 0.1);
        }

        .btn-confirm {
          background: linear-gradient(135deg, #8bc34a, #689f38);
          color: white;
        }

        .btn-confirm:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(139, 195, 74, 0.4);
        }

        /* Notifications */
        .notifications {
          position: fixed;
          top: 80px;
          right: 20px;
          z-index: 400;
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-width: 400px;
        }

        .notification {
          background: white;
          padding: 16px 20px;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
          border-left: 4px solid #8bc34a;
          font-size: 13px;
          color: #2d3e1f;
          animation: slideInRight 0.3s ease, fadeOut 0.5s ease 3.5s forwards;
        }

        @keyframes fadeOut {
          to {
            opacity: 0;
            transform: translateX(100%);
          }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .items-grid,
          .campaign-grid {
            grid-template-columns: 1fr;
          }

          .quick-stats {
            grid-template-columns: 1fr;
          }

          .profile-stats {
            grid-template-columns: 1fr;
          }

          .tree-impact {
            grid-template-columns: 1fr;
          }

          .nav-menu {
            width: 100%;
          }

          .badges-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      {view === 'login' ? (
        <LoginView />
      ) : (
        <>
          <header className="app-header">
            <div className="header-left">
              <Leaf size={24} />
              <span className="header-title">TRUEKIT</span>
            </div>
            <button className="menu-btn" onClick={() => setShowMenu(true)}>
              <Menu size={24} />
            </button>
          </header>

          <main className="main-content">
            {view === 'home' && <HomeView />}
            {view === 'campaign' && <CampaignView />}
            {view === 'collaborations' && <CollaborationsView />}
            {view === 'publish' && <PublishView />}
            {view === 'profile' && <ProfileView />}
          </main>

          {showMenu && (
            <>
              <div className="nav-overlay" onClick={() => setShowMenu(false)} />
              <nav className="nav-menu">
                <div className="nav-header">
                  <span className="nav-title">Menú</span>
                  <button className="close-btn" onClick={() => setShowMenu(false)}>
                    <X size={24} />
                  </button>
                </div>
                <div className="nav-items">
                  <button
                    className={`nav-item ${view === 'home' ? 'active' : ''}`}
                    onClick={() => { setView('home'); setShowMenu(false); }}
                  >
                    <Package size={20} />
                    Inicio
                  </button>
                  <button
                    className={`nav-item ${view === 'campaign' ? 'active' : ''}`}
                    onClick={() => { setView('campaign'); setShowMenu(false); }}
                  >
                    <Clock size={20} />
                    Servicios en Campaña
                  </button>
                  <button
                    className={`nav-item ${view === 'collaborations' ? 'active' : ''}`}
                    onClick={() => { setView('collaborations'); setShowMenu(false); }}
                  >
                    <Heart size={20} />
                    Colaboraciones
                  </button>
                  <button
                    className={`nav-item ${view === 'publish' ? 'active' : ''}`}
                    onClick={() => { setView('publish'); setShowMenu(false); }}
                  >
                    <Plus size={20} />
                    Publicar Artículo
                  </button>
                  <button
                    className={`nav-item ${view === 'profile' ? 'active' : ''}`}
                    onClick={() => { setView('profile'); setShowMenu(false); }}
                  >
                    <Users size={20} />
                    Mi Perfil
                  </button>
                </div>
              </nav>
            </>
          )}

          {selectedItem && (
            <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <Package size={32} />
                  <h3>Detalles del Intercambio</h3>
                </div>
                <div className="modal-body">
                  <div className="modal-image">{selectedItem.image}</div>
                  <p><strong>{selectedItem.name}</strong></p>
                  <p>{selectedItem.description}</p>

                  <div className="exchange-info">
                    <div className="exchange-row">
                      <span>Valor del artículo:</span>
                      <span>{selectedItem.value} TT</span>
                    </div>
                    <div className="exchange-row">
                      <span>Tus TrueTokens:</span>
                      <span>{trueTokens} TT</span>
                    </div>
                    <div className="exchange-row">
                      <span>Después del intercambio:</span>
                      <span>{trueTokens + selectedItem.value} TT</span>
                    </div>
                  </div>
                </div>
                <div className="modal-actions">
                  <button className="btn-cancel" onClick={() => setSelectedItem(null)}>
                    Cancelar
                  </button>
                  <button
                    className="btn-confirm"
                    onClick={() => {
                      makeExchange(selectedItem);
                      setShowTransportModal(true);
                    }}
                  >
                    Confirmar Intercambio
                  </button>
                </div>
              </div>
            </div>
          )}

          {showTransportModal && (
            <div className="modal-overlay" onClick={() => setShowTransportModal(false)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <Bus size={32} />
                  <h3>Movilidad Sostenible</h3>
                </div>
                <div className="modal-body">
                  <p>¿Usaste transporte público para este intercambio?</p>
                  <p>Muestra tu ticket y recibe 10 TrueTokens adicionales como bonificación.</p>
                </div>
                <div className="modal-actions">
                  <button className="btn-cancel" onClick={() => setShowTransportModal(false)}>
                    No esta vez
                  </button>
                  <button className="btn-confirm" onClick={usePublicTransport}>
                    Mostrar Ticket
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="notifications">
            {notifications.map(notif => (
              <div key={notif.id} className="notification">
                {notif.message}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}