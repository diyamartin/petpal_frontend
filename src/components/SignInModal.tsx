// SignInModal.tsx

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

const SignInModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const { login } = useAuth();
  // State for email and password
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // <-- ADDED PASSWORD STATE
  // The 'name' state is removed as it is not needed for the API login
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Check if required fields are filled (optional, but good practice)
    if (!email || !password) {
        setLoading(false);
        // Toast message here if desired, otherwise rely on AuthContext catch
        return; 
    }

    try {
      // CORRECT CALL: Passing email and password to the login function
      await login({ email, password }); 
      onClose();
    } catch (err) {
      // Error handled in AuthContext (shows toast for 'Invalid credentials')
    } finally {
      setLoading(false);
    }
  };

  return (
    <div aria-modal="true" role="dialog" className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-w-md w-full bg-card p-6 rounded-2xl shadow max-h-[90vh] overflow-auto mx-auto">
        <h3 className="text-lg font-semibold mb-2">Sign in to PetPal</h3>
        <form onSubmit={onSubmit} className="space-y-3">
          
          {/* 1. Email Input */}
          <input 
            className="w-full p-2 rounded-md border border-input bg-background" 
            placeholder="Email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            type="email" // Use correct type
            required
          />
          
          {/* 2. Password Input */}
          <input 
            className="w-full p-2 rounded-md border border-input bg-background" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            type="password" // IMPORTANT: Hides the input characters
            required
          />

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            {/* Disable button if loading or required fields are empty */}
            <Button type="submit" variant="hero" disabled={loading || !email || !password}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignInModal;