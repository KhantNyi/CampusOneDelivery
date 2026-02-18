"use client";

export default function ProfilePage() {
  return (
    <div className="container">
      <div className="top-nav">
        <button className="back-btn" onClick={() => window.history.back()}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div className="page-title">Customer Profile</div>
      </div>

      <div className="login-content" style={{ maxWidth: 600, margin: "40px auto 0", textAlign: "center" }}>
        <div className="profile-avatar">
          <i className="fa-solid fa-user"></i>
          <span className="edit-photo-hint">Edit your photo</span>
        </div>

        <div className="input-group">
          <input type="text" defaultValue="Paing Min Thant" />
        </div>

        <div className="input-group">
          <input type="tel" defaultValue="+66 123 456 789" />
        </div>

        <div className="input-group">
          <input type="text" defaultValue="ABAC Hua Mak" />
        </div>

        <div className="cart-bill" style={{ border: "none", padding: 0 }}>
          <button className="checkout-btn" onClick={() => window.alert("Profile Updated!")}>Edit Profile</button>
        </div>
      </div>

      <style jsx global>{`
        .profile-avatar {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: #e0e0e0;
          margin: 0 auto 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 40px;
          position: relative;
        }
        .edit-photo-hint {
          position: absolute;
          bottom: -25px;
          font-size: 12px;
          color: #6b7280;
          width: 100%;
          text-align: center;
        }
      `}</style>
    </div>
  );
}