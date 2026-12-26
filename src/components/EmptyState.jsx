import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
export default function EmptyState({
  title,
  children,
  to = "/catalog",
  label = "Перейти в каталог",
}) {
  return (
    <div className="empty-state">
      <ShoppingBag size={40} strokeWidth={1} />
      <h2>{title}</h2>
      <p>{children}</p>
      <Link className="button" to={to}>
        {label}
      </Link>
    </div>
  );
}
