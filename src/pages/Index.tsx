import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Product, Country, CartItem } from "@/types";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetail } from "@/components/ProductDetail";
import { CartDrawer } from "@/components/CartDrawer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingCart } from "lucide-react";
import { cartStorage } from "@/lib/cart-storage";
import { generateWhatsAppMessage, openWhatsApp } from "@/lib/whatsapp";
import { toast } from "sonner";

const Index = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
    fetchCountries();
    setCartItems(cartStorage.getCart());
  }, []);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const fetchCountries = async () => {
    try {
      const { data, error } = await supabase
        .from("countries")
        .select("*")
        .eq("is_active", true)
        .order("name");

      if (error) throw error;
      setCountries(data || []);
    } catch (error) {
      console.error("Error fetching countries:", error);
      toast.error("Failed to load countries");
    }
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    const updatedCart = cartStorage.addItem({ product, quantity });
    setCartItems(updatedCart);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    const updatedCart = cartStorage.updateQuantity(productId, quantity);
    setCartItems(updatedCart);
  };

  const handleRemoveItem = (productId: string) => {
    const updatedCart = cartStorage.removeItem(productId);
    setCartItems(updatedCart);
    toast.success("Item removed from cart");
  };

  const handleCheckout = () => {
    if (!selectedCountry) {
      toast.error("Please select a country");
      return;
    }

    const subtotal = cartStorage.getSubtotal();
    const savings = cartStorage.getSavings();
    const message = generateWhatsAppMessage(
      cartItems,
      selectedCountry,
      subtotal,
      savings
    );

    openWhatsApp(selectedCountry.whatsapp_number, message);
  };

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const categories = ["All", "Ovens", "Cooling"];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-xl text-muted-foreground">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary">Inoksan</h1>
            <p className="text-sm text-muted-foreground">
              Professional Kitchen Equipment
            </p>
          </div>

          <Button
            onClick={() => setIsCartOpen(true)}
            variant="outline"
            size="lg"
            className="relative"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartItems.length > 0 && (
              <Badge className="absolute -right-2 -top-2 h-6 w-6 rounded-full p-0">
                {cartStorage.getTotalItems()}
              </Badge>
            )}
          </Button>
        </div>
      </header>

      <main className="container py-8">
        <div className="mb-8">
          <h2 className="mb-4 text-3xl font-bold">Browse Products</h2>
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList>
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onViewDetails={setSelectedProduct}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-xl text-muted-foreground">
              No products found in this category
            </p>
          </div>
        )}
      </main>

      <ProductDetail
        product={selectedProduct}
        open={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        countries={countries}
        selectedCountry={selectedCountry}
        onSelectCountry={setSelectedCountry}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
};

export default Index;
