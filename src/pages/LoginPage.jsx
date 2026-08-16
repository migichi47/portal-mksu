export function LoginPage() {
  return (
    <div>
      <img
        src="http://portal.mksu.ac.ke/uploads/ee3b8b87-92fb-4e7f-934d-526732fb6217.png?v=503s4oSvUjTqdRxFR5WG7vNWKkXGdWScQ56unzpq0Dg"
        alt=""
      />
      <div className="space-y-4">
        <img
          src="http://portal.mksu.ac.ke/uploads/d43faab3-a112-42cb-8375-3186da5c10a2.png?v=HNyhge_cT7bMssJGTooWoZTUB7VN_LMwsr79ZssMVLc"
          alt="mksu logo"
          className="w-25"
        />
        <h1 className="text-primary font-bold text-4xl">Hi, welcome back</h1>
        <p>Please fill in your details to log in</p>
        <div>
          <h2>Username</h2>
          <input
            type="text"
            name=""
            id=""
            placeholder="Student No/ Employee No"
          />
          <h2>Password</h2>
          <input type="text" placeholder="Enter your Password" />
          <label htmlFor="">
            <input type="radio" />
            Remember me
          </label>
          <p>Forgot Password?</p>
          <button>Sign In</button>
        </div>
        <p>
          <span>Don't have an account?</span>
          <span>Sign Up</span>
        </p>
        <div>Copyright © 2026- ABNO Softwares International</div>
      </div>
    </div>
  );
}
