import { useEffect, useContext } from "react";
import { StoreContext } from "../../app/providers.tsx";

const AboutUsPage = () => {
  const { state, aboutUs, AboutUsService } = useContext(StoreContext);
  const aboutUsState = aboutUs.aboutUs;

  useEffect(() => {
    AboutUsService.getAboutUs();
    // console.log("Current global state:", state);
  }, []);

  return (
    <>
      <h1>About Us</h1>
      {aboutUsState?.isLoading === true && <p>Loading about us...</p>}

      {aboutUsState &&
        aboutUsState.isLoading === false &&
        aboutUsState?.data &&
        aboutUsState?.data.length > 0 && (
          <section>{aboutUsState?.data[1]}</section>
        )}
    </>
  );
};

export default AboutUsPage;
