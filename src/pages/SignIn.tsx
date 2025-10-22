// src/pages/SignIn.tsx

import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const SignIn = () => {
  const { login } = useAuth(); // Use the 'login' function
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from || "/"; // Redirect destination

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast({
        title: "Input Error",
        description: "Please enter both your Email and Password.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      // Call the login function
      await login({ email, password }); 
      navigate(from); // Redirect on successful login
    } catch (err) {
      // Error is handled by the toast in AuthContext
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-card p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-semibold mb-4">Sign In to PetPal</h2>
        <form onSubmit={onSubmit} className="space-y-3">
          
          <input 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Email" 
            className="w-full p-2 rounded-md border border-input bg-background" 
            type="email"
            required
          />
          
          <input 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Password" 
            className="w-full p-2 rounded-md border border-input bg-background" 
            type="password"
            required
          />
          
          <div className="flex justify-between items-center pt-2">
            <Button type="button" variant="link" onClick={() => navigate('/signup')}>
                Don't have an account?
            </Button>
            <Button type="submit" variant="hero" disabled={loading || !email || !password}>
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignIn;