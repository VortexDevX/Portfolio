import HomeSlice from "../components/HomeSlice";

export const metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Page() {
  return <HomeSlice />;
}
