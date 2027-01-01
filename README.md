# Portfolio - Vaishnav V

A modern, responsive portfolio website showcasing my work as a Web and App Developer. This portfolio is crafted using [Next.js](https://nextjs.org/) and features a sleek design with smooth animations.

**Live Site:** [vaishnavv.netlify.app](https://vaishnavv.netlify.app/)

**GitHub Repository:** [vyshnav-v/react-portfolio](https://github.com/vyshnav-v/react-portfolio)

## 🖥️ Technologies Used

- [Nextjs.js](https://nextjs.org/) : A React-based, open-source framework for building efficient and scalable web applications.
- [Tailwind CSS](https://tailwindcss.com) : A utility-first CSS framework for rapid UI development.
- [TypeScript](https://www.typescriptlang.org): A typed superset of JavaScript that provides enhanced tooling and developer productivity.
- [Framer motion](https://www.framer.com/motion/): A React animation library that brings motion to your user interfaces.

## 👨‍💻 About Me

I'm **Vaishnav V**, a Web and App Developer specializing in React.js, React Native, and Next.js. Based in Kochi, Kerala, India, I build high-performance, user-focused web and mobile applications.

**Skills:** React.js, React Native, Next.js, Node.js, JavaScript, TypeScript, HTML, CSS, Tailwind CSS, and more.

**Connect with me:**

- 🌐 Portfolio: [vaishnavv.netlify.app](https://vaishnavv.netlify.app/)
- 💼 LinkedIn: [vaishnavofficial](https://www.linkedin.com/in/vaishnavofficial/)
- 🐙 GitHub: [vyshnav-v](https://github.com/vyshnav-v)
- 𝕏 X: [@Vaishna30943894](https://x.com/Vaishna30943894)

## 🌐 Open Source

Feel free to use it as a template for your own portfolio or any other projects. You are granted the freedom to modify, distribute, and use the code for any purpose, unleashing your creativity without any restrictions.

If you have any improvements, ideas or find any bugs, don't hesitate to submit a pull request or open an issue.

## 🛑 Important Note

1. Update google site verification code with your own inside `/src/data/siteMetaData.mjs`. Can be created for free using your google email id at <https://search.google.com/search-console/welcome>

## 🌟 Customizable theme

There are some premade themes that I have made for this portfolio inside `theme-expamples.css` file. Just copy paste the styles to `globals.css` after that you are good to go or Create your own theme by editing the css variables in `globals.css`

### Note

1. When creating custom theme the css variables only take hsl value seperated by space
2. Theme color for Animated Logo have to be hard coded.

#### Examples of Premade Themes

The portfolio includes several premade themes like Violet, Rose, Emerald, Blue, and Golden/Yellow that you can use as a starting point for your customization.

## ✨ SEO

1. The project automatically generates sitemap.xml and robots.txt files within the public folder by leveraging the project's file structure. This process is initiated through the scripts located at `src/scripts/generateSitemap.mjs`, executed either after the project is built or by running the command `yarn sitemap`.
2. It's important to note that [dynamic routes](https://nextjs.org/docs/pages/building-your-application/routing/dynamic-routes), identified by file or folder names in square brackets (e.g., [segmentName], [id], or [slug]), are excluded from the sitemap.xml.
3. Update google site verification code with your own inside `/src/data/siteMetaData.mjs`. Can be created for free using your google email id at <https://search.google.com/search-console/welcome>
4. Update the site metadata (title, description, social links, etc.) in `/src/data/siteMetaData.mjs` to match your personal information.

## 🛠️ Development setup

### Step 1 - Install dependencies

```bash
yarn install
```

### Step 2 - Run the development server

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the portfolio.
