import { motion } from "framer-motion";
import { BUSINESS, whatsappLink } from "@/lib/business";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={whatsappLink(`Hi ${BUSINESS.name}, I'd like to ask about your products.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
    >
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-40 animate-ping" />
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        className="relative w-7 h-7"
        aria-hidden="true"
      >
        <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.426-.545-.516-1.146-1.347-1.46-2.018a.346.346 0 0 1-.045-.168c0-.372.969-.733.969-1.218 0-.245-.687-1.247-.83-1.534-.143-.287-.343-.43-.687-.43-.115 0-.215 0-.33.014-.5.057-1.747.946-1.747 2.464 0 1.275.687 2.464 1.547 3.567 1.547 2.005 3.296 3.41 5.66 4.225.55.187 1.318.43 1.93.43.43 0 .86-.115 1.275-.215.6-.143 1.318-.6 1.59-1.146.143-.286.244-.6.244-.918 0-.358-1.318-.946-1.605-1.046-.215-.072-.473-.143-.715-.215zm-2.79 7.2c-1.86 0-3.69-.502-5.305-1.43L7.05 24.06l1.146-3.41a10.485 10.485 0 0 1-1.69-5.74c0-5.79 4.696-10.486 10.486-10.486 5.79 0 10.486 4.697 10.486 10.486 0 5.79-4.696 10.486-10.486 10.486zm0-23.07C9.395 1.335 3.83 6.9 3.83 13.825c0 2.16.572 4.296 1.66 6.176L3.5 26.485l6.706-1.96a13.21 13.21 0 0 0 6.114 1.518c6.927 0 12.49-5.566 12.49-12.49S23.247 1.335 16.32 1.335z" />
      </svg>
    </motion.a>
  );
}
