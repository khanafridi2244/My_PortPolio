
const cloth = '/image/cloth.jpg';
const outfit = '/image/outfit.jpg';
const marketplace = '/image/marketplace.jpg';
const videotube = '/image/videotube.jpg';
const chatapp = '/image/chatapp.jpg';
const kitabaura = '/image/kitabaura.png';


export const projectsData = [
  {
    id: 1,
    name: "KitabAura",
    description:
      "KitabAura is a full-stack online book platform built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It provides users with a responsive interface to explore books across categories, manage their personal library and favorites, track reading progress with an integrated reader, and interact with reviews and book requests.",
    role: "MERN Stack",
    tools: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
    ],
    link: "",
    code: "https://github.com/khanafridi2244/Kitab_Aura",
    demo: "",
    image: kitabaura,
  },

  {
    id: 2,
    name: "VideoTube Backend",
    description:
      "Developed a scalable RESTful backend for a video-sharing platform using Node.js, Express.js, MongoDB, and Mongoose, implementing a clean MVC architecture. Built core features including user authentication, video uploads, likes/dislikes, comments, subscriptions, playlists, and watch history, with robust error handling and API validation. Implemented JWT-based authentication and authorization, secure password hashing with bcrypt, file uploads using Multer, and cloud storage integration with Cloudinary.",
    tools: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Multer",
      "Cloudinary",
    ],
    role: "Backend Developer",
    link: "",
    code: "https://github.com/khanafridi2244/VideoTube_Backend_Project",
    demo: "",
    image: videotube,
  },
  {
    id: 3,
    name: "Freelancer Marketplace",
    description:
      "Developed a full-stack freelancer marketplace using React.js Node.js, Express.js, and MongoDB, enabling users to create profiles, post projects, and submit proposals. Implemented secure JWT authentication, role-based access control (Client/Freelancer), RESTful APIs, and MongoDB data management for users, jobs, and applications. Built key features including project posting, proposal submission, freelancer profiles, job search and filtering, and a responsive UI.",
    tools: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    role: "Full Stack Developer",
    link: "",
    code: "https://github.com/khanafridi2244/Freelancer_Marketplace",
    demo: "",
    image: marketplace,
  },
  {
    id: 4,
    name: "Outfit Virtual Assistant (FYP)",
    description:
      "Developed an AI-powered Outfit Virtual Assistant using React.js, Python, Streamlit, OpenCV, and PyTorch, enabling personalized clothing recommendations and virtual try-on functionality. Implemented image processing and machine learning models for outfit recommendation and virtual fitting, integrating a responsive user interface to enhance the online shopping experience.",
    tools: ["React", "Python", "Streamlit", "OpenCV", "PyTorch"],
    role: "Full Stack Developer",
    link: "",
    code: "https://github.com/khanafridi2244/Final_Year_Project-Outfit_Virtual_Assistant",
    demo: "",
    image: outfit,
  },
  {
    id: 5,
    name: "Chat App",
    description:
      "A one-on-one chat application built as the frontend for a public REST API (FreeAPI.app), handling user registration, JWT-based login, and persistent chat sessions. Built a sidebar for browsing existing chats and starting new ones, plus a message thread view with real-time-feeling send/receive, auto-scroll, and loading states. Used React Context for global auth state and an Axios instance with request interceptors to auto-attach the JWT to every API call.",
    tools: ["JavaScript", "React", "Tailwind", "Vite", "React Router", "Axios", "Context API", "JWT"],
    role: "Frontend Developer",
    link: "",
    code: "https://github.com/khanafridi2244/Chat_App",
    demo: "",
    image: chatapp,
  },

  {
    id: 6,
    name: "Cloth Store",
    description:
      "A modern e-commerce platform for a clothing store with product browsing, categories, shopping cart, and a responsive user interface.",
    role: "MERN Stack",
    tools: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JavaScript"
    ],
    link: "",
    code: "https://github.com/khanafridi2244/Cloth_Store",
    image: cloth,

  },


];



// Do not remove any property.
// Leave it blank instead as shown below

// {
//     id: 1,
//     name: '',
//     description: "",
//     tools: [],
//     role: '',
//     code: '',
//     demo: '',
//     image: crefin,
// },
