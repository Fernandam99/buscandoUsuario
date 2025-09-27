import { motion } from "framer-motion";

export default function UserCard({ usuario, onClick }) {
  return (
    <motion.div
      onClick={onClick}
      className="p-4 bg-white shadow-md rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick();
        }
      }}
      aria-label={`Abrir detalles de ${usuario.nombre} ${usuario.apellidos}`}
    >
      <img
        className="w-24 h-24 object-cover rounded-full mx-auto mb-2"
        src={usuario.foto}
        alt={`${usuario.nombre} ${usuario.apellidos}`}
      />
      <h3 className="font-bold mt-2 text-gray-900">
        {usuario.nombre} {usuario.apellidos}
      </h3>
      <p className="text-gray-600">{usuario.ocupacion}</p>
      <p className="text-gray-600">{usuario.perfil}</p>
      <p className="text-xs text-blue-500 mt-1 hover:underline">{usuario.correo}</p>
    </motion.div>
  );
}
