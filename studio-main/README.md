
# MindSpace - Student Mental Health Support

MindSpace is a secure and private mental health and psychological support system for higher education campuses. It provides students with immediate AI support, confidential counseling bookings, and a safe moderated peer forum.

## Local Development

To run this application on your local machine:

1.  **Clone the project**
2.  **Install dependencies**: `npm install`
3.  **Run the server**: `npm run dev`
4.  **Access the app**: **[http://localhost:9002](http://localhost:9002)**

## Project Folder Structure

All application source code is located in the `src/` folder for maximum organization:

- **`src/app/`**: Next.js App Router directory. Contains all pages, routes, and global styles.
- **`src/ai/`**: Genkit AI logic. Contains `flows/` for Mindy AI's grounded reasoning and `genkit.ts` for configuration.
- **`src/components/`**: Reusable UI components.
  - `ui/`: ShadCN components (buttons, cards, dialogs, etc.).
  - `layout/`: Shared layouts like the `Navbar`.
- **`src/lib/`**: Centralized utilities, types, and static data (e.g., Wellness Glossary, Placeholder Images).
- **`src/firebase/`**: Firebase configuration and custom hooks for Firestore/Auth interaction.
- **`src/hooks/`**: Custom React hooks for device detection and notifications.

## Key Features

- **Mindy AI Chatbot**: 24/7 support grounded in Mental Health Reference Books and MSDMA Protocols. Supporting English, Hindi, French, and German.
- **Crisis Response Center**: Immediate access to emergency contacts, action steps, and campus ambulance details.
- **Peer Support Forum**: Moderated community discussions with an integrated **Wellness Glossary** for keyword explanations.
- **Confidential Booking**: Securely schedule sessions with campus counselors without academic record exposure.

## Emergency Contact Info
- **Ambulance (24/7)**: 102
- **Ambulance Vehicle**: JK-01-AMB-108
- **Ambulance Driver (Sandeep)**: 94191-23456
- **Technical Port**: 9002
