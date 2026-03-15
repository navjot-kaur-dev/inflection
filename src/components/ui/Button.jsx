export default function Button({ children, variant = 'primary', ...props }) {
  const variants = {
    primary: 'bg-primary text-black hover:scale-105',
    outline: 'border border-white/10 hover:bg-white/5',
    danger: 'bg-danger/20 text-danger border border-danger/30'
  };

  return (
    <button className={`px-4 py-2 rounded-lg font-bold transition-all active:scale-95 ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
}