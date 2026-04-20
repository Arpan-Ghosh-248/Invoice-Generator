# 📄 Invoice Generator (Micro-SaaS)

A premium, modern, and professional web application for generating Indian GST-compliant invoices with ease. Built with high-end aesthetics, real-time preview, and seamless PDF export.

![Invoice Generator Preview](https://via.placeholder.com/1200x600?text=Invoice+Generator+Preview) *<!-- Replace with a real screenshot after generating one -->*

## ✨ Features

- **💎 Premium UI/UX**: Vibrant gradients, glassmorphism, and a sleek dark-mode inspired aesthetic.
- **🇮🇳 GST Compliance**: Built-in support for HSN/SAC codes, CGST/SGST/IGST calculations, and party details (GSTIN, State Code).
- **🚀 Real-time Editor**: Dynamic multi-step form with instant preview of the final invoice.
- **📄 Professional PDF Export**: High-fidelity PDF generation using `@react-pdf/renderer`.
- **📱 Responsive Design**: Fully optimized for desktop and mobile workflows.
- **🛠 Customizable**: Easily modify seller/buyer details, line items, and declarations.

## 🛠 Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **PDF Generation**: [@react-pdf/renderer](https://react-pdf.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS Modules (Glassmorphism & Gradients)

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Arpan-Ghosh-248/Invoice-Generator.git
   cd Invoice-Generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open the app**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```text
src/
├── app/            # Next.js App Router (Pages & Layouts)
├── components/     # UI Components (Form, Preview, PDF Template)
├── hooks/          # Custom React hooks
├── lib/            # Utility functions (Formatting, Calculations)
├── styles/         # Global styles and theme tokens
└── types/          # TypeScript interfaces & types
```

## 📄 License

This project is licensed under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
