import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, Facebook, Instagram, Flame, ChefHat, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
}

interface MenuCategory {
  title: string;
  icon: string;
  items: MenuItem[];
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const menuData: MenuCategory[] = [
  {
    title: "Espetinhos Clássicos",
    icon: "🥩",
    items: [
      { id: "1", name: "Carne Clássico BR", price: 8.90 },
      { id: "4", name: "Frango na Brasa", price: 8.90 },
      { id: "5", name: "Coração no Palito BR", price: 8.90 },
      { id: "6", name: "Linguíça Raiz", price: 8.90 },
      { id: "7", name: "Linguíça Apimentada", price: 8.90 },
      { id: "8", name: "Tulipinha Frango", price: 8.90 },
      { id: "9", name: "Pão de Alho", price: 8.90 },
      { id: "10", name: "Queijo Coalho", price: 8.90 },
    ],
  },
  {
    title: "Espetinhos Prime",
    icon: "🍗",
    items: [
      { id: "11", name: "Medalhão de Carne", price: 12.90 },
      { id: "12", name: "Medalhão de Frango", price: 12.90 },
      { id: "13", name: "Medalhão de Queijo Coalho", price: 12.90 },
      { id: "14", name: "Queijo Coalho no Melaço (mel)", price: 12.90 },
      { id: "15", name: "Picanha na Brasa (Sal Aji)", price: 15.90 },
    ],
  },
  {
    title: "Jantinhas",
    icon: "🍽️",
    items: [
      { id: "16", name: "Jantinha Clássica (Acompanha 1 espeto)", price: 21.90 },
      { id: "17", name: "Jantinha Prime BR (Acompanha 1 espeto)", price: 23.90 },
      { id: "18", name: "Jantinha Picanha (Acompanha 1 espeto)", price: 27.90 },
    ],
  },
  {
    title: "3 Espetinhos Tábua",
    icon: "🔥",
    items: [
      { id: "19", name: "Trio Clássicos BR (3 Espetos da escolha)", price: 33.90 },
      { id: "20", name: "Trio Primes BR (3 Espetos da escolha)", price: 37.90 },
      { id: "21", name: "Trio Picanhas (3 Espetos de Picanha)", price: 55.90 },
    ],
  },
  {
    title: "Acompanhamentos",
    icon: "🍟",
    items: [
      { id: "22", name: "Arroz", price: 7.00 },
      { id: "23", name: "Mandioca", price: 7.00 },
      { id: "24", name: "Farofa", price: 4.00 },
      { id: "25", name: "Vinagrete", price: 4.00 },
    ],
  },
  {
    title: "Porções",
    icon: "🍖",
    items: [
      { id: "26", name: "Mandioca Frita", price: 12.90 },
      { id: "27", name: "Batata Frita", price: 21.90 },
      { id: "28", name: "Fritas com Cheddar", price: 25.90 },
      { id: "29", name: "Fritas com Calabresa", price: 28.90 },
    ],
  },
  {
    title: "Bebidas",
    icon: "🍹",
    items: [
      { id: "30", name: "Água", price: 5.00 },
      { id: "31", name: "Água com Gás", price: 6.00 },
      { id: "32", name: "Sucos", price: 7.00 },
      { id: "33", name: "Coca Cola Lata", price: 7.00 },
      { id: "34", name: "Coca Cola Litro", price: 10.00 },
      { id: "35", name: "Fanta Litro", price: 10.00 },
      { id: "36", name: "Energético", price: 15.00 },
      { id: "37", name: "Original Lata", price: 5.00 },
      { id: "38", name: "Heineken", price: 10.00 },
      { id: "39", name: "Coronita", price: 10.00 },
      { id: "40", name: "Caipirinha", price: 15.00 },
    ],
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    neighborhood: "",
    city: "",
    paymentMethod: "pix",
  });

  const whatsappNumber = "5491176045122";
  const googleMapsUrl = "https://www.google.com/maps/place/25%C2%B031'09.5%22S+54%C2%B037'14.2%22W/@-25.5195576,-54.6207628,105m/data=!3m1!1e3!4m12!1m7!3m6!1s0x94f68ff78eee9f5f:0x736df0a39ae585eb!2sLago+de+la+Rep%C3%BAblica!8m2!3d-25.5157064!4d-54.6197775!16s%2Fg%2F11gxt5mk3f!3m3!8m2!3d-25.519315!4d-54.62062?entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D";

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    
    const cartSummary = cart
      .map((item) => `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2)}`)
      .join("\n");

    const paymentMethodLabel = {
      pix: "PIX",
      card: "Cartão de Crédito",
      alias: "Alias",
      bitcoin: "Bitcoin",
    }[formData.paymentMethod];

    const message = encodeURIComponent(
      `Olá! Gostaria de fazer um pedido:\n\n${cartSummary}\n\n*Total: R$ ${total.toFixed(2)}*\n\n*Dados de Entrega:*\nNome: ${formData.name}\nTelefone: ${formData.phone}\nEndereço: ${formData.address}\nBairro: ${formData.neighborhood}\nCidade: ${formData.city}\n\n*Forma de Pagamento:* ${paymentMethodLabel}`
    );

    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
    setShowCheckout(false);
    setCart([]);
    setFormData({
      name: "",
      phone: "",
      address: "",
      neighborhood: "",
      city: "",
      paymentMethod: "pix",
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation - Sticky */}
      <header className="sticky top-0 z-50 bg-white border-b-2 border-[#E8DCC8] shadow-md">
        <div className="container py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="EspettoBR"
              className="h-14 w-14 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold text-[#2C2416]">ESPETTO BR</h1>
              <p className="text-xs text-[#C1440E] font-semibold">Serve no Local/Delivery</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-8">
              <a
                href="#menu"
                className="text-[#2C2416] hover:text-[#C1440E] font-semibold transition"
              >
                Cardápio
              </a>
              <a
                href="#contato"
                className="text-[#2C2416] hover:text-[#C1440E] font-semibold transition"
              >
                Contato
              </a>
            </nav>
            <button
              onClick={() => setShowCart(true)}
              className="relative p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ShoppingCart className="text-[#C1440E]" size={24} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#C1440E] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative text-white py-8 md:py-16 overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C2416]/85 via-[#2C2416]/75 to-[#5C3D2E]/85"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-48 h-48 md:w-96 md:h-96 bg-[#C1440E] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 md:w-96 md:h-96 bg-[#D4A574] rounded-full blur-3xl"></div>
        </div>

        <div className="container relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center">
            <div className="animate-fade-in-up order-2 md:order-1">
              <div className="flex items-center gap-2 mb-2 md:mb-4">
                <Flame className="text-[#FF6B35]" size={20} />
                <span className="text-[#D4A574] font-bold text-xs md:text-sm uppercase tracking-wider">
                  Espetinhos Deliciosos
                </span>
              </div>
              <h2 className="text-2xl md:text-5xl font-bold mb-2 md:mb-4 leading-tight">
                Um Suculento Sabor, vem Provar!
              </h2>
              <p className="text-sm md:text-lg text-gray-200 mb-4 md:mb-8">
                Preparado na brasa com ingredientes frescos.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <button
                  onClick={() => setShowCart(true)}
                  className="btn-primary flex items-center justify-center gap-2 text-base md:text-lg py-2 md:py-3 px-4 md:px-6"
                >
                  <ShoppingCart size={18} />
                  Ver Carrinho
                </button>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center justify-center gap-2 text-base md:text-lg py-2 md:py-3 px-4 md:px-6"
                >
                  <MapPin size={18} />
                  Localização
                </a>
              </div>
            </div>

            <div className="flex justify-center md:justify-end animate-slide-in-left order-1 md:order-2">
              <img
                src="/logo.png"
                alt="EspettoBR Logo"
                className="h-40 w-40 md:h-80 md:w-80 object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <ChefHat className="text-[#C1440E]" size={32} />
              <h2 className="text-4xl md:text-5xl font-bold text-[#2C2416]">
                Nosso Cardápio
              </h2>
            </div>
            <p className="text-gray-600 text-lg">
              Escolha entre nossas deliciosas opções preparadas na brasa
            </p>
          </div>

          <div className="flex overflow-x-auto gap-2 mb-12 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap md:justify-center">
            {menuData.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveCategory(index)}
                className={`px-4 py-3 rounded-full font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 ${
                  activeCategory === index
                    ? "bg-[#C1440E] text-white shadow-lg scale-105"
                    : "bg-white text-[#2C2416] border-2 border-[#E8DCC8] hover:border-[#C1440E]"
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                {category.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuData[activeCategory].items.map((item, index) => (
              <div
                key={item.id}
                className="card-item group hover:border-l-8 hover:shadow-2xl animate-fade-in-up bg-white rounded-xl overflow-hidden"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="p-5">
                  <div className="flex justify-between items-start gap-3 mb-2">
                    <h3 className="font-bold text-lg text-[#2C2416] flex-1 group-hover:text-[#C1440E] transition">
                      {item.name}
                    </h3>
                  </div>
                  {item.description && (
                    <p className="text-sm text-gray-600 mb-3">
                      {item.description}
                    </p>
                  )}
                  <div className="flex justify-between items-center">
                    <div className="price-tag text-2xl font-bold text-[#C1440E]">
                      R$ {item.price.toFixed(2)}
                    </div>
                    <button
                      onClick={() => addToCart(item)}
                      className="bg-[#C1440E] hover:bg-[#A03A0A] text-white p-2 rounded-lg transition transform hover:scale-110"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-[#F4D4A8] to-[#E8DCC8] border-l-4 border-[#C1440E] p-6 rounded-lg shadow-md">
            <p className="text-[#2C2416] font-semibold text-center text-lg">
              ✨ Todas as jantinhas e trios acompanham: <br className="md:hidden" />
              <span className="text-[#C1440E]">Arroz, Mandioca, Farofa, Vinagrete e Molho da Casa</span>
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="bg-gradient-to-b from-[#2C2416] to-[#1A1510] text-white py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
            Encontre-nos
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="bg-[#C1440E] p-3 rounded-full group-hover:bg-[#D4A574] transition transform group-hover:scale-110">
                  <MapPin className="text-white" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2 text-[#D4A574]">Localização</h3>
                  <p className="text-gray-300 text-lg">
                    Em frente ao Lago da República
                    <br />
                    Ciudad del Este, Paraguai
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="bg-[#C1440E] p-3 rounded-full group-hover:bg-[#D4A574] transition transform group-hover:scale-110">
                  <Clock className="text-white" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2 text-[#D4A574]">Horário</h3>
                  <p className="text-gray-300 text-lg">
                    <strong>Seg-Qui:</strong> 18h00 - 23h30
                    <br />
                    <strong>Sex-Sab:</strong> 17h30 - 00h00
                    <br />
                    <strong>Dom:</strong> Fechado
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="bg-[#C1440E] p-3 rounded-full group-hover:bg-[#D4A574] transition transform group-hover:scale-110">
                  <Phone className="text-white" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2 text-[#D4A574]">WhatsApp</h3>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D4A574] hover:text-[#F4D4A8] font-bold text-lg transition"
                  >
                    +54 9 11 7604-5122
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-2xl mb-8 text-[#D4A574]">
                  Siga-nos nas Redes Sociais
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://facebook.com/espettobr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#C1440E] hover:bg-[#D4A574] p-2 rounded-full transition transform hover:scale-110 duration-300"
                  >
                    <Facebook size={24} className="text-white" />
                  </a>
                  <a
                    href="https://instagram.com/espettobr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#C1440E] hover:bg-[#D4A574] p-2 rounded-full transition transform hover:scale-110 duration-300"
                  >
                    <Instagram size={24} className="text-white" />
                  </a>
                </div>
              </div>

              <button
                onClick={() => setShowCart(true)}
                className="btn-primary text-xl py-4 px-8 w-full md:w-auto"
              >
                Fazer Pedido Agora
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1510] text-gray-400 py-8 border-t-2 border-[#5C3D2E]">
        <div className="container text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <img src="/logo.png" alt="EspettoBR" className="h-10 w-10" />
            <p>
              <strong className="text-white">ESPETTO BR</strong> — Cardápio Digital
            </p>
          </div>
          <p className="text-sm">
            Em frente ao Lago da República, lado da UCP à 50 metros, Ciudad del Este, Paraguai
          </p>
          <p className="text-sm mt-4">
            © 2025 EspettoBR. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* Cart Modal */}
      <Dialog open={showCart} onOpenChange={setShowCart}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-[#2C2416]">Seu Carrinho</DialogTitle>
          </DialogHeader>

          {cart.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="mx-auto mb-4 text-gray-400" size={48} />
              <p className="text-gray-600">Seu carrinho está vazio</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <h4 className="font-bold text-[#2C2416]">{item.name}</h4>
                    <p className="text-sm text-gray-600">R$ {item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="bg-gray-300 hover:bg-gray-400 text-white px-2 py-1 rounded"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="bg-gray-300 hover:bg-gray-400 text-white px-2 py-1 rounded"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 hover:bg-red-600 text-white p-2 rounded ml-2"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))}

              <div className="border-t-2 pt-4 mt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-lg text-[#2C2416]">Total:</span>
                  <span className="text-2xl font-bold text-[#C1440E]">
                    R$ {total.toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setShowCart(false);
                    setShowCheckout(true);
                  }}
                  className="btn-primary w-full"
                >
                  Continuar para Checkout
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Checkout Modal */}
      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-[#2C2416]">Finalizar Pedido</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleCheckout} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-[#2C2416] mb-2">
                Nome Completo
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#C1440E]"
                placeholder="Seu nome"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#2C2416] mb-2">
                Telefone
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#C1440E]"
                placeholder="(XX) XXXXX-XXXX"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#2C2416] mb-2">
                Endereço
              </label>
              <input
                type="text"
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#C1440E]"
                placeholder="Rua, número"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-[#2C2416] mb-2">
                  Bairro
                </label>
                <input
                  type="text"
                  required
                  value={formData.neighborhood}
                  onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#C1440E]"
                  placeholder="Bairro"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#2C2416] mb-2">
                  Cidade
                </label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#C1440E]"
                  placeholder="Ciudad del Este"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-[#2C2416] mb-2">
                Forma de Pagamento
              </label>
              <select
                value={formData.paymentMethod}
                onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#C1440E]"
              >
                <option value="pix">PIX</option>
                <option value="card">Cartão de Crédito</option>
                <option value="alias">Alias</option>
                <option value="bitcoin">Bitcoin</option>
              </select>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-[#2C2416]">Total do Pedido:</span>
                <span className="text-2xl font-bold text-[#C1440E]">
                  R$ {total.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setShowCheckout(false)}
                className="flex-1 btn-secondary"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 btn-primary"
              >
                Enviar Pedido via WhatsApp
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

