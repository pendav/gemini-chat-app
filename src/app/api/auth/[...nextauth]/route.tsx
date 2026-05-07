import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    // Aquí puedes extender la sesión para guardar el ID de usuario si usas DB después
    async session({ session, token }) {
      return session;
    },
  },
  pages: {
    signIn: "/auth/signin", // Opcional: para personalizar la página de login
  },
});

export { handler as GET, handler as POST };
