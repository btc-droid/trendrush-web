import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        // CONTOH USER SETUP (nanti bisa sambungkan database)
        const dummyUser = {
          id: "1",
          name: "User Demo",
          email: "user@gmail.com",
          password: "123456",
        };

        if (
          credentials?.email === dummyUser.email &&
          credentials?.password === dummyUser.password
        ) {
          return dummyUser;
        }

        return null;
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
