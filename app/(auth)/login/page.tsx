 "use client";

 import { useState } from "react";
 import { useAuth } from "@/contexts/AuthContext";
 import { useRouter } from "next/navigation";
 import Link from "next/link";

 export default function LoginPage() {
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [error, setError] = useState("");
   const [loading, setLoading] = useState(false);

   const { loginWithEmail, loginWithGoogle } = useAuth();
   const router = useRouter();

   const handleEmailLogin = async (e: React.FormEvent) => {
     e.preventDefault();
     setError("");
     setLoading(true);
     try {
       await loginWithEmail(email, password);
       router.push("/");
     } catch (err: any) {
       setError("Erro ao fazer login. Verifique suas credenciais.");
     } finally {
       setLoading(false);
     }
   };

   const handleGoogleLogin = async () => {
     setError("");
     setLoading(true);
     try {
       await loginWithGoogle();
       router.push("/");
     } catch (err: any) {
       setError("Erro ao fazer login com Google");
     } finally {
       setLoading(false);
     }
   };

   return (
     <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center px-4">
       <div className="max-w-md w-full bg-[#FFFFFF] rounded-lg shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-[#2D2D2D] mb-2">Fazer Login</h1>
          <p className="text-[#666666]">Acesse sua conta para continuar</p>
        </div>

         {error && (
           <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
             {error}
           </div>
         )}

         <form onSubmit={handleEmailLogin} className="space-y-4 mb-6">
           <div>
             <label className="block text-[#2D2D2D] font-medium mb-2">Email</label>
             <input
               type="email"
               value={email}
               onChange={(e) => setEmail(e.target.value)}
               className="w-full px-4 py-2 border border-[#E5E5E5] rounded-lg focus:ring-2 focus:ring-[#CD7643] focus:border-transparent"
               placeholder="seu@email.com"
               required
             />
           </div>

           <div>
             <label className="block text-[#2D2D2D] font-medium mb-2">Senha</label>
             <input
               type="password"
               value={password}
               onChange={(e) => setPassword(e.target.value)}
               className="w-full px-4 py-2 border border-[#E5E5E5] rounded-lg focus:ring-2 focus:ring-[#CD7643] focus:border-transparent"
               placeholder="••••••••"
               required
             />
           </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#CD7643] text-white py-2 md:py-3 rounded-lg font-medium hover:bg-[#B86738] transition disabled:opacity-50"
          >
             {loading ? "Entrando..." : "Entrar"}
           </button>
         </form>

         <div className="relative mb-6">
           <div className="absolute inset-0 flex items-center">
             <div className="w-full border-t border-[#E5E5E5]"></div>
           </div>
           <div className="relative flex justify-center text-sm">
             <span className="px-2 bg-[#FFFFFF] text-[#666666]">Ou</span>
           </div>
         </div>

         <button
           onClick={handleGoogleLogin}
           disabled={loading}
           className="w-full flex items-center justify-center gap-3 bg-[#FFFFFF] border border-[#E5E5E5] text-[#666666] py-3 rounded-lg font-medium hover:bg-[#F5F5F5] transition disabled:opacity-50"
         >
           <svg className="w-5 h-5" viewBox="0 0 24 24">
             <path
               fill="#4285F4"
               d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
             />
             <path
               fill="#34A853"
               d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
             />
             <path
               fill="#FBBC05"
               d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
             />
             <path
               fill="#EA4335"
               d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
             />
           </svg>
           Continuar com Google
         </button>

         <p className="text-center text-[#666666] mt-6">
           Não tem conta?{" "}
           <Link href="/cadastro" className="text-[#CD7643] hover:underline font-medium">
             Criar conta
           </Link>
         </p>
       </div>
     </div>
   );
 }

