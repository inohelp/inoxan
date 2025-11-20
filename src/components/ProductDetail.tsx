import { useState } from "react";
import { Product } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, ShoppingCart, Package } from "lucide-react";
import { toast } from "sonner";

interface ProductDetailProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetail = ({
  product,
  open,
  onClose,
  onAddToCart,
}: ProductDetailProps) => {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const discountPercentage = Math.round(
    ((product.regular_price - product.discount_price) / product.regular_price) *
      100
  );

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    toast.success(`Added ${quantity} ${product.name} to cart`);
    setQuantity(1);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-2xl">
            {product.name}
            <Badge className="bg-badge-sku text-white">
              <Package className="mr-1 h-3 w-3" />
              {product.sku}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full rounded-lg object-cover"
            />
            <Badge className="absolute right-3 top-3 bg-badge-discount text-white">
              -{discountPercentage}%
            </Badge>
          </div>

          <div className="flex flex-col gap-4">
            <Badge variant="outline" className="w-fit">
              {product.category}
            </Badge>

            <p className="text-muted-foreground">{product.description}</p>

            <div className="space-y-2 rounded-lg border bg-muted/50 p-4">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-price-discount">
                  €{product.discount_price.toFixed(2)}
                </span>
                <span className="text-lg text-price-regular line-through">
                  €{product.regular_price.toFixed(2)}
                </span>
              </div>
              <p className="text-lg font-semibold text-success">
                You save €
                {(product.regular_price - product.discount_price).toFixed(2)} (
                {discountPercentage}%)
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium">Stock:</span>
              <span
                className={
                  product.stock > 10 ? "text-success" : "text-destructive"
                }
              >
                {product.stock} units available
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-medium">Quantity:</span>
              <div className="flex items-center rounded-md border">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-16 text-center font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  disabled={quantity >= product.stock}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add {quantity} to Cart
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
