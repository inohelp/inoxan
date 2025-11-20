import { useState } from "react";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onViewDetails: (product: Product) => void;
}

export const ProductCard = ({
  product,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) => {
  const [quantity, setQuantity] = useState(1);

  const discountPercentage = Math.round(
    ((product.regular_price - product.discount_price) / product.regular_price) *
      100
  );

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    toast.success(`Added ${quantity} ${product.name} to cart`);
    setQuantity(1);
  };

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div
        className="relative cursor-pointer overflow-hidden"
        onClick={() => onViewDetails(product)}
      >
        <img
          src={product.image_url}
          alt={product.name}
          className="h-64 w-full object-cover transition-transform group-hover:scale-105"
        />
        <Badge className="absolute right-3 top-3 bg-badge-discount text-white">
          -{discountPercentage}%
        </Badge>
      </div>

      <CardContent className="p-6">
        <div className="mb-2">
          <h3
            className="cursor-pointer text-xl font-semibold transition-colors hover:text-primary"
            onClick={() => onViewDetails(product)}
          >
            {product.name}
          </h3>
          <Badge variant="secondary" className="mt-2 bg-badge-sku text-white">
            SKU: {product.sku}
          </Badge>
        </div>

        <Badge variant="outline" className="mb-3">
          {product.category}
        </Badge>

        <div className="mb-4 space-y-1">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-price-discount">
              €{product.discount_price.toFixed(2)}
            </span>
            <span className="text-sm text-price-regular line-through">
              €{product.regular_price.toFixed(2)}
            </span>
          </div>
          <p className="text-sm text-success">
            Save €{(product.regular_price - product.discount_price).toFixed(2)}
          </p>
        </div>

        <p className="mb-4 text-sm text-muted-foreground">
          Stock: {product.stock} units
        </p>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-md border">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center font-medium">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
              disabled={quantity >= product.stock}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <Button
          className="w-full"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};
