import { useState } from "react";
import { Lock, User, X, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { API_BASE_URL } from "../utils/api/config";
import { toast } from "sonner@2.0.3";

export function AdminLogin({ onLogin, onBack }: { onLogin: () => void; onBack: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const serverUrl = API_BASE_URL;
      const response = await fetch(`${serverUrl}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Login failed:", response.status, errorText);
        throw new Error(`Server error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("adminAuth", "true");
        toast.success("Login successful!");
        onLogin();
      } else {
        setError(data.message || "Invalid username or password");
        toast.error(data.message || "Invalid credentials");
      }
    } catch (err: any) {
      console.error("Login error:", err);
      const errorMessage = err.message || "An error occurred. Please try again.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ 
        backgroundColor: "#0E0E0E",
        backgroundImage: "radial-gradient(circle at 50% 0%, rgba(212, 0, 0, 0.1) 0%, transparent 50%)"
      }}
    >
      <Card 
        className="w-full max-w-md border-2 relative"
        style={{
          backgroundColor: "#181818",
          borderColor: "#2A2A2A",
        }}
      >
        {/* Close Button */}
        <Button
          onClick={onBack}
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 h-8 w-8 rounded-full hover:bg-[#D40000] transition-all"
          style={{ color: "#D40000" }}
        >
          <X className="h-4 w-4" />
        </Button>

        <CardHeader className="text-center pb-6">
          <div className="flex justify-center mb-4">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#D40000" }}
            >
              <ShieldCheck className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-4xl mb-2">
            <span style={{ color: "#D40000" }}>AURA</span>
            <span style={{ color: "#FFFFFF" }}>MOVIES</span>
          </CardTitle>
          <CardDescription style={{ color: "#9CA3AF", fontSize: "16px" }}>
            Admin Panel Login
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username" style={{ color: "#FFFFFF" }}>
                Username
              </Label>
              <div className="relative">
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5"
                  style={{ color: "#9CA3AF" }}
                />
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10 h-12 text-base"
                  style={{ 
                    backgroundColor: "#0E0E0E", 
                    borderColor: "#2A2A2A", 
                    color: "#FFFFFF" 
                  }}
                  placeholder="Enter your username"
                  required
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" style={{ color: "#FFFFFF" }}>
                Password
              </Label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5"
                  style={{ color: "#9CA3AF" }}
                />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-12 text-base"
                  style={{ 
                    backgroundColor: "#0E0E0E", 
                    borderColor: "#2A2A2A", 
                    color: "#FFFFFF" 
                  }}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                />
              </div>
            </div>

            {error && (
              <div 
                className="p-3 rounded-md text-sm text-center"
                style={{ 
                  backgroundColor: "rgba(212, 0, 0, 0.1)", 
                  border: "1px solid rgba(212, 0, 0, 0.3)",
                  color: "#FF6B6B" 
                }}
              >
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-12 text-base"
              style={{ 
                backgroundColor: "#D40000",
                color: "#FFFFFF"
              }}
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Logging in...</span>
                </div>
              ) : (
                "Login to Admin Panel"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
