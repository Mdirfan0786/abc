import styled from "styled-components";
import { Button } from "./ui/button";

const PriceTag = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.25rem;
  font-weight: bold;
`;

export function ProductCard({ name, price }) {
  return (
    <div className="p-6 rounded-xl shadow bg-white dark:bg-gray-900 space-y-4">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
        {name}
      </h3>

      <PriceTag>{price}</PriceTag>

      <Button className="w-full">Buy Now</Button>
    </div>
  );
}
