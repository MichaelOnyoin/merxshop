// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { ShoppingCart, User, Search, Menu, X, LogOut } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { useCart } from '@/store/useCart';
// import { auth, loginWithGoogle, logout } from '@/lib/firebase';
// import { useAuthState } from 'react-firebase-hooks/auth';
// import { CartDrawer } from './CartDrawer';
// import {
//   Sheet,
//   SheetContent,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from "@/components/ui/sheet";

// export default function Navbar() {
//   const [isSearchOpen, setIsSearchOpen] = useState(false);
//   const { getItemCount } = useCart();
//   const [user] = useAuthState(auth);
//   const itemCount = getItemCount();
//   const navigate = useNavigate();

//   return (
//     <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
//       <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
//         {/* Logo */}
//         <Link to="/" className="flex items-center gap-2">
//           <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
//             <span className="text-white font-bold text-xl">M</span>
//           </div>
//           <span className="font-bold text-xl tracking-tight hidden sm:block">Merxpress</span>
//         </Link>

//         {/* Desktop Navigation */}
//         <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
//           <Link to="/" className="hover:text-black transition-colors">Shop All</Link>
//           <button className="hover:text-black transition-colors">Categories</button>
//           <button className="hover:text-black transition-colors">Featured</button>
//         </div>

//         {/* Actions */}
//         <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-end">
//           <div className="relative max-w-xs w-full hidden lg:block">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
//             <Input 
//               placeholder="Search products..." 
//               className="pl-10 h-9 bg-neutral-100 border-none focus-visible:ring-1 focus-visible:ring-black"
//             />
//           </div>

//           <div className="flex items-center gap-1 sm:gap-2">
//             <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsSearchOpen(!isSearchOpen)}>
//               <Search className="w-5 h-5" />
//             </Button>

//             {user ? (
//               <div className="flex items-center gap-2">
//                 <Button variant="ghost" size="icon" className="rounded-full overflow-hidden">
//                   <img src={user.photoURL || ''} alt={user.displayName || ''} className="w-full h-full object-cover" />
//                 </Button>
//                 <Button variant="ghost" size="icon" onClick={() => logout()}>
//                   <LogOut className="w-5 h-5" />
//                 </Button>
//               </div>
//             ) : (
//               <Button variant="ghost" size="icon" onClick={() => loginWithGoogle()}>
//                 <User className="w-5 h-5" />
//               </Button>
//             )}

//             <CartDrawer />
//           </div>

//           {/* Mobile Menu */}
//           <Sheet>
//             <SheetTrigger >
//               <Button variant="ghost" size="icon" className="md:hidden">
//                 <Menu className="w-6 h-6" />
//               </Button>
//             </SheetTrigger>
//             <SheetContent side="right" className="w-[300px] p-4">
//               <SheetHeader>
//                 <SheetTitle className="text-left font-bold text-xl">Menu</SheetTitle>
//               </SheetHeader>
//               <div className="flex flex-col gap-6 mt-8">
//                 <Link to="/" className="text-lg font-medium border-b pb-2">Shop All</Link>
//                 <button className="text-lg font-medium border-b pb-2 text-left">Categories</button>
//                 <button className="text-lg font-medium border-b pb-2 text-left">Featured</button>
//                 <button className="text-lg font-medium border-b pb-2 text-left">Account</button>
//               </div>
//             </SheetContent>
//           </Sheet>
//         </div>
//       </div>
//     </nav>
//   );
// }


import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, LogOut, Settings, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/store/useCart';
import { auth, logout } from '@/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { CartDrawer } from './CartDrawer';
import { AuthModal } from './AuthModal';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  
  const { getItemCount } = useCart();
  const [user] = useAuthState(auth);
  const itemCount = getItemCount();
  const navigate = useNavigate();

  const openLogin = () => {
    setAuthTab('login');
    setIsAuthModalOpen(true);
  };

  const openSignUp = () => {
    setAuthTab('signup');
    setIsAuthModalOpen(true);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">M</span>
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">Merxpress</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
          <Link to="/shop" className="hover:text-black transition-colors">Shop All</Link>
          <Link to="/shop?category=Electronics" className="hover:text-black transition-colors">Electronics</Link>
          <Link to="/shop?category=Fashion" className="hover:text-black transition-colors">Fashion</Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-end">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const q = formData.get('q');
              if (q) navigate(`/shop?q=${encodeURIComponent(q.toString())}`);
            }}
            className="relative max-w-xs w-full hidden lg:block"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input 
              name="q"
              placeholder="Search products..." 
              className="pl-10 h-9 bg-neutral-100 border-none focus-visible:ring-1 focus-visible:ring-black"
            />
          </form>

          <div className="flex items-center gap-1 sm:gap-2">
            <Sheet open={isSearchOpen} onOpenChange={setIsSearchOpen}>
              <SheetTrigger>
                <Button variant="ghost" size="icon" className="lg:hidden text-neutral-600">
                  <Search className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="top" className="h-24">
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const q = formData.get('q');
                    if (q) {
                      navigate(`/shop?q=${encodeURIComponent(q.toString())}`);
                      setIsSearchOpen(false);
                    }
                  }}
                  className="relative flex items-center h-full max-w-2xl mx-auto"
                >
                  <Search className="absolute left-4 w-5 h-5 text-neutral-400" />
                  <Input 
                    name="q"
                    autoFocus
                    placeholder="Search for premium products..." 
                    className="pl-12 h-14 bg-neutral-100 border-none text-lg"
                  />
                </form>
              </SheetContent>
            </Sheet>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button variant="ghost" size="icon" className="rounded-full overflow-hidden border border-neutral-100 p-0.5">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover rounded-full" />
                    ) : (
                      <div className="w-full h-full bg-neutral-100 flex items-center justify-center">
                        <User className="w-4 h-4 text-neutral-600" />
                      </div>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-xl p-2 mt-2">
                  <DropdownMenuLabel className="font-bold px-3 py-2">My Account</DropdownMenuLabel>
                  <div className="px-3 py-1.5 text-xs text-neutral-500 mb-1">{user.email}</div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="rounded-lg px-3 py-2 cursor-pointer">
                    <User className="mr-2 h-4 w-4" /> Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem className="rounded-lg px-3 py-2 cursor-pointer">
                    <CreditCard className="mr-2 h-4 w-4" /> Orders
                  </DropdownMenuItem>
                  <DropdownMenuItem className="rounded-lg px-3 py-2 cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" /> Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="rounded-lg px-3 py-2 cursor-pointer text-red-600 focus:text-red-700" onClick={() => logout()}>
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button variant="ghost" size="icon">
                    <User className="w-5 h-5 text-neutral-600" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 rounded-xl p-2 mt-2">
                  <DropdownMenuItem className="rounded-lg px-3 py-2 cursor-pointer font-medium" onClick={openLogin}>
                    Login
                  </DropdownMenuItem>
                  <DropdownMenuItem className="rounded-lg px-3 py-2 cursor-pointer font-medium" onClick={openSignUp}>
                    Sign Up
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            <CartDrawer />
          </div>

          <AuthModal 
            isOpen={isAuthModalOpen} 
            onClose={() => setIsAuthModalOpen(false)} 
            defaultTab={authTab}
          />

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" />}>
              <Menu className="w-6 h-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <SheetHeader>
                <SheetTitle className="text-left font-bold text-xl">Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-6 mt-8">
                <Link to="/" className="text-lg font-medium border-b pb-2">Shop All</Link>
                <button className="text-lg font-medium border-b pb-2 text-left">Categories</button>
                <button className="text-lg font-medium border-b pb-2 text-left">Featured</button>
                {user ? (
                  <button className="text-lg font-medium border-b pb-2 text-left" onClick={() => logout()}>Logout</button>
                ) : (
                  <button className="text-lg font-medium border-b pb-2 text-left" onClick={openLogin}>Account</button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
