import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  return (
    <footer className="flex justify-center items-center font-primary py-4 text-gray-700 dark:text-lighter ">
      Built with
      <FontAwesomeIcon
        icon={faHeart}
        className="text-red-500 mx-1 animate-pulse"
        aria-hidden="true"
      />
      by
      <a
        href="https://rahulkunainta.pages.dev/"
        target="_blank"
        rel="noreferrer"
        className="px-1 text-primary dark:text-white font-semibold transition-colors duration-300 hover:text-dark dark:hover:text-lighter"
      >
        Rahul Kunainta
      </a>
    </footer>
  );
}
