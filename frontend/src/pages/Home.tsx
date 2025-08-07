import Button from "../components/Button";
import Navbar from "../components/Navbar";
import { FaArrowRight } from "react-icons/fa6";


function Home() {
  return (
    <div>
      <Navbar />

      <div
        style={{ height: "calc(100vh - 62.5227px)" }}
        className="h-screen flex flex-col justify-center items-center gap-10"
      >
        <div className="max-w-2xl mx-auto">
          <h1 className="text-white text-6xl font-bold text-center">
            Smart task tracking for everyday efficiency
          </h1>
          <p className="font-semibold text-center text-xl text-gray-500 mt-10">
            A sleek and intuitive task management app designed to help you plan,
            prioritize, and track your daily goals — making every day more
            productive, focused, and efficient.
          </p>
        </div>

        <div className="flex gap-5">
          <Button color={"#8334eb"} text={"Get Started"} />
          <Button color="" text={"Learn More"} icon={<FaArrowRight />} />
        </div>
      </div>
    </div>
  );
}

export default Home;
