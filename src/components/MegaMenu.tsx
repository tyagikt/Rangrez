import React from 'react';

interface MegaMenuProps {
  isOpen: boolean;
  category?: 'women' | 'kalakaari';
  onClose: () => void;
  onSelectSubcategory: (sub: string) => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  isOpen,
  category = 'women',
  onClose,
  onSelectSubcategory,
}) => {
  if (!isOpen) return null;

  const isKalakaari = category === 'kalakaari';

  // Women items
  const womenColumns = [
    {
      title: 'ETHNIC',
      items: [
        { label: 'Sarees', target: 'sarees' },
        { label: 'Kurta Sets', target: 'kurta-sets' },
        { label: 'Anarkali', target: 'anarkali' },
        { label: 'Suits', target: 'anarkali' },
        { label: 'Co-ord Sets', target: 'co-ord-sets' },
        { label: 'Lehengas', target: 'lehengas' },
        { label: 'Dresses', target: 'dresses' },
      ],
    },
    {
      title: 'WESTERN',
      items: [
        { label: 'Dresses', target: 'dresses' },
        { label: 'Tops', target: 'tops' },
        { label: 'Shirts', target: 'tops' },
        { label: 'Trousers', target: 'trousers' },
        { label: 'Skirts', target: 'trousers' },
        { label: 'Co-ord Sets', target: 'co-ord-sets' },
      ],
    },
    {
      title: 'INNERWEAR',
      items: [
        { label: 'Bras', target: 'tops' },
        { label: 'Panties', target: 'tops' },
        { label: 'Lingerie Sets', target: 'tops' },
        { label: 'Shapewear', target: 'tops' },
      ],
    },
    {
      title: 'ACTIVEWEAR',
      items: [
        { label: 'Active Tops', target: 'tops' },
        { label: 'Active Bottoms', target: 'trousers' },
        { label: 'Active Sets', target: 'co-ord-sets' },
      ],
    },
  ];

  // Kalakaari items matching Screenshot 2026-10-15 131018.png
  const kalakaariColumns = [
    {
      title: 'SAREES',
      items: [
        { label: 'Kalamkari Sarees', target: 'kalamkari-sarees' },
        { label: 'Printed Sarees', target: 'kalamkari-sarees' },
        { label: 'Handcrafted Sarees', target: 'kalamkari-sarees' },
      ],
    },
    {
      title: 'DRESS SETS',
      items: [
        { label: 'Kalamkari Dress Sets', target: 'kalamkari-dress-sets' },
        { label: 'Kurta Sets', target: 'kalamkari-dress-sets' },
        { label: 'Anarkali Sets', target: 'kalamkari-dress-sets' },
      ],
    },
    {
      title: 'FABRIC',
      items: [
        { label: 'Kalamkari Fabric', target: 'kalamkari-fabric' },
        { label: 'Printed Fabric', target: 'kalamkari-fabric' },
        { label: 'Handcrafted Fabric', target: 'kalamkari-fabric' },
      ],
    },
    {
      title: 'DUPATTAS',
      items: [
        { label: 'Kalamkari Dupattas', target: 'kalamkari-dupattas' },
        { label: 'Printed Dupattas', target: 'kalamkari-dupattas' },
        { label: 'Handcrafted Dupattas', target: 'kalamkari-dupattas' },
      ],
    },
  ];

  const columns = isKalakaari ? kalakaariColumns : womenColumns;

  return (
    <div
      onMouseLeave={onClose}
      className="absolute top-full left-0 right-0 z-40 bg-[#f6efe3] text-[#2c2219] shadow-[0_25px_60px_rgba(0,0,0,0.55)] border-t border-[#c9a35f]/40 animate-in fade-in slide-in-from-top-2 duration-300 select-none overflow-hidden"
    >
      {/* Botanical Flourish Watermark on Left */}
      <svg
        viewBox="0 0 200 200"
        className="absolute -left-10 top-0 h-full w-auto opacity-15 text-[#b89a62] pointer-events-none stroke-current fill-none stroke-[1.2]"
      >
        <path d="M0 18 C 46 14, 86 34, 110 70 C 130 100, 140 140, 142 196" />
        <path d="M22 20 C 30 40, 30 56, 22 70" />
        <path d="M62 32 C 72 52, 72 68, 62 84" />
        <path d="M100 62 C 112 82, 114 100, 106 116" />
        <path d="M126 106 C 136 124, 138 142, 132 158" />
        <g fill="currentColor">
          <ellipse rx="17" ry="6.5" transform="translate(30,44) rotate(58)" />
          <ellipse rx="19" ry="7" transform="translate(70,60) rotate(62)" />
          <ellipse rx="18" ry="6.5" transform="translate(110,92) rotate(56)" />
          <ellipse rx="16" ry="6" transform="translate(134,134) rotate(60)" />
        </g>
      </svg>

      <div className="relative z-10 max-w-[1520px] mx-auto px-8 sm:px-12 lg:px-16 py-10 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          
          {/* Dynamic 4 Columns (Span 2 each on desktop) */}
          {columns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <div className="mb-4">
                <h4 className="text-[11px] sm:text-[12px] tracking-[0.28em] uppercase font-medium text-[#7c6132] font-sans">
                  {col.title}
                </h4>
                <span className="w-8 h-[1px] bg-[#b89a62] block mt-1.5" />
              </div>
              <ul className="space-y-3 font-serif text-[15px] sm:text-[16px] text-[#3b3025]">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => {
                        onSelectSubcategory(isKalakaari ? `kalakaari:${item.target}` : item.target);
                        onClose();
                      }}
                      className="hover:text-[#b89a62] transition-colors text-left font-normal"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Right Featured Editorial Card (Span 4 on desktop) */}
          <div className="lg:col-span-4 pl-0 lg:pl-6">
            <div
              onClick={() => {
                onSelectSubcategory(isKalakaari ? 'kalakaari' : 'women');
                onClose();
              }}
              className="group relative aspect-[4/2.6] sm:aspect-[4/3] overflow-hidden rounded-xs cursor-pointer shadow-[0_15px_35px_rgba(0,0,0,0.3)] border border-[#c9a35f]/50"
            >
              <img
                src={isKalakaari ? '/assets/s4-p1.jpg' : '/assets/women-clean.jpg'}
                alt={isKalakaari ? 'Kalakaari Hand-drawn Textile Art' : 'The Women’s Edit'}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ objectPosition: isKalakaari ? '50% 35%' : '62% 30%' }}
              />

              {/* Bottom Gradient Scrim */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(14, 24, 16, 0) 30%, rgba(14, 24, 16, 0.7) 70%, rgba(10, 18, 12, 0.94) 100%)',
                }}
              />

              {/* Text on Card matching Screenshot 2026-10-15 131018.png */}
              <div className="absolute inset-x-6 bottom-5 z-10 text-left">
                <h3
                  className="font-serif font-medium text-xl sm:text-2xl text-[#f7efdc] tracking-[0.06em] uppercase leading-tight mb-1"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {isKalakaari ? 'KALAKAARI' : 'THE WOMEN’S EDIT'}
                </h3>
                <p
                  className="font-serif italic text-xs sm:text-sm text-[#eccf8b]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {isKalakaari ? 'Art that tells a story...' : 'Elegance in every drape.'}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
