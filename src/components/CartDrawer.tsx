import { CartItem, Country } from "@/types";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, Trash2, MessageCircle, Package } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  countries: Country[];
  selectedCountry: Country | null;
  onSelectCountry: (country: Country) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export const CartDrawer = ({
  open,
  onClose,
  items,
  countries,
  selectedCountry,
  onSelectCountry,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.discount_price * item.quantity,
    0
  );

  const regularTotal = items.reduce(
    (sum, item) => sum + item.product.regular_price * item.quantity,
    0
  );

  const savings = regularTotal - subtotal;

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Shopping Cart ({items.length})</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-muted-foreground">Your cart is empty</p>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 pr-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 rounded-lg border p-4"
                  >
                    <img
                      src={item.product.image_url}
                      alt={item.product.name}
                      className="h-24 w-24 rounded-md object-cover"
                    />

                    <div className="flex flex-1 flex-col gap-2">
                      <div>
                        <h4 className="font-semibold">{item.product.name}</h4>
                        <Badge
                          variant="secondary"
                          className="mt-1 bg-badge-sku text-xs text-white"
                        >
                          <Package className="mr-1 h-3 w-3" />
                          {item.product.sku}
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 rounded-md border">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() =>
                              onUpdateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() =>
                              onUpdateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                            disabled={item.quantity >= item.product.stock}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive"
                          onClick={() => onRemoveItem(item.product.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <p className="font-semibold text-price-discount">
                        {selectedCountry?.currency || "€"}
                        {(item.product.discount_price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="space-y-4 border-t pt-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Select Country
                </label>
                <select
                  className="w-full rounded-md border bg-background p-2"
                  value={selectedCountry?.id || ""}
                  onChange={(e) => {
                    const country = countries.find((c) => c.id === e.target.value);
                    if (country) onSelectCountry(country);
                  }}
                >
                  <option value="">Choose a country...</option>
                  {countries.map((country) => (
                    <option key={country.id} value={country.id}>
                      {country.flag} {country.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="font-medium">
                    {selectedCountry?.currency || "€"} {subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-success">Total Savings:</span>
                  <span className="font-medium text-success">
                    {selectedCountry?.currency || "€"} {savings.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span className="font-semibold">Final Total:</span>
                  <span className="text-xl font-bold text-price-discount">
                    {selectedCountry?.currency || "€"} {subtotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={onCheckout}
                disabled={!selectedCountry}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Checkout via WhatsApp
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};
