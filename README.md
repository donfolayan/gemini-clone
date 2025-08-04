# Gemini Clone

A modern, responsive React application that replicates the Google Gemini AI interface, built with Vite and powered by the Google Generative AI API.

## 🌟 Features

- **AI Chat Interface**: Clean and intuitive chat UI similar to Google Gemini
- **Real-time Streaming**: Streaming responses from Google's Gemini AI model
- **Responsive Design**: Mobile-friendly sidebar and chat interface
- **Message Formatting**: Supports bold text and line breaks in AI responses
- **Recent Chat History**: Sidebar shows previous conversation prompts
- **Loading States**: Smooth loading animations during AI response generation
- **Google Sans Font**: Authentic Google typography experience

## 🛠️ Tech Stack

- **Frontend**: React 19, CSS3
- **Build Tool**: Vite
- **AI Integration**: Google Generative AI (`@google/generative-ai`)
- **Icons**: React Icons
- **Styling**: Custom CSS with modern flexbox layouts

## 📁 Project Structure

```
gemini-clone/
├── public/
│   ├── fonts/          # Google Sans font files
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Main/       # Main chat interface
│   │   ├── Sidebar/    # Navigation and chat history
│   │   └── UserMessages/ # Message display component
│   ├── config/
│   │   └── gemini.js   # Google AI API configuration
│   ├── context/
│   │   └── Context.jsx # React Context for state management
│   ├── assets/         # Icons and images
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env                # Environment variables
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn
- Google AI Studio API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/gemini-clone.git
   cd gemini-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_GEMINI_API_KEY=your_google_ai_api_key_here
   ```

   Get your API key from [Google AI Studio](https://aistudio.google.com/)

4. **Add fonts (Optional)**
   
   Place Google Sans font files in `public/fonts/` directory:
   ```
   public/fonts/
   ├── GoogleSans-Regular.ttf
   ├── GoogleSans-Medium.ttf
   ├── GoogleSans-Bold.ttf
   └── GoogleSans-Italic.ttf
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to `http://localhost:5173`

## 🔧 Configuration

### API Settings

The Gemini AI configuration is located in `src/config/gemini.js`. You can modify:

- **Model**: Currently using `gemini-1.5-flash`
- **Tools**: Google Search integration enabled
- **System Instructions**: Customizable AI behavior

### Styling

- **Main styles**: `src/index.css`
- **Component styles**: Individual CSS files in component directories
- **Theme**: Dark theme with custom color palette

## 📝 Usage

1. **Start a conversation**: Type your message in the input field at the bottom
2. **Send message**: Press Enter or click the send button
3. **View response**: AI responses appear with proper formatting
4. **Chat history**: Previous prompts are saved in the sidebar
5. **Responsive**: Works on desktop and mobile devices

## 🎨 Features in Detail

### Message Formatting
- **Bold text**: Use `**text**` for bold formatting
- **Line breaks**: Use `*` for line breaks
- **HTML rendering**: Responses are rendered as HTML for rich formatting

### Sidebar Navigation
- **Collapsible**: Click the menu icon to toggle sidebar
- **Recent chats**: Shows previous conversation prompts
- **Scrollable**: Handles long chat history with smooth scrolling

### Loading States
- **Animated loader**: CSS animation during response generation
- **Smooth transitions**: Hover effects and state changes

## 🚦 API Limits

### Free Tier Limits
- **Daily requests**: 1,500 requests per day
- **Rate limit**: 15 requests per minute
- **Model access**: `gemini-1.5-flash` model

If you exceed limits, the app will show an error message. Consider upgrading to a paid plan for higher limits.

## 🏗️ Build for Production

```bash
# Build the project
npm run build

# Preview the build
npm run preview
```

The build files will be generated in the `dist/` directory.

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GEMINI_API_KEY` | Google AI Studio API key | Yes |

## 🐛 Troubleshooting

### Common Issues

1. **API Key Error**
   - Ensure your `.env` file is in the root directory
   - Verify your API key is correct
   - Check if the API key has proper permissions

2. **Quota Exceeded**
   - Wait for daily quota reset (midnight Pacific Time)
   - Consider upgrading to a paid plan
   - Implement request caching to reduce API calls

3. **Icons Not Displaying**
   - Verify react-icons is installed
   - Check component imports

4. **Font Issues**
   - Ensure font files are in `public/fonts/`
   - Check font file names match CSS imports

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- Google AI team for the Generative AI API
- React team for the amazing framework
- Vite team for the fast build tool
- React Icons for the icon library

## 📞 Support

If you have any questions or run into issues, please:

1. Check the [Issues](https://github.com/your-username/gemini-clone/issues) page
2. Create a new issue with detailed information
3. Include error messages and steps to reproduce

---

**Note**: This is an unofficial clone created for educational purposes. Google Gemini is a trademark of Google LLC.

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
