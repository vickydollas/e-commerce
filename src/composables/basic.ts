import { ref } from "vue";
const mobileMenuOpen = ref(false);
const cartCount = ref(0);
const isCartOpen = ref(false)
export default function useBasic() {
  return {
    mobileMenuOpen,
    cartCount,
    isCartOpen
  };
}
