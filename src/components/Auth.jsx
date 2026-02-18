import { useState } from "react";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-container">
      <div className="auth-card">

        {/* LEFT SIDE */}
        <div className="auth-left">
          <h1>{isLogin ? "Welcome Back" : "Join Us Today"}</h1>
          <p>
            {isLogin
              ? "Login to continue exploring amazing features."
              : "Create your account to get started."}
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="auth-right">

          {/* Tabs */}
          <div className="auth-tabs">
            <span
              className={isLogin ? "active" : ""}
              onClick={() => setIsLogin(true)}
            >
              Login
            </span>
            <span
              className={!isLogin ? "active" : ""}
              onClick={() => setIsLogin(false)}
            >
              Signup
            </span>
          </div>

          {/* Forms */}
          {isLogin ? (
            <>
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Password" />
              <button>Login</button>
            </>
          ) : (
            <>
              <input type="text" placeholder="Full Name" />
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Password" />
              <button>Create Account</button>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default Auth;
