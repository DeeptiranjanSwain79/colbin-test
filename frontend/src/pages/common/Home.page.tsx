import { Button, Container } from "@mui/material";
import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/wrappers/Layout";
import NavbarContext from "../../contexts/Navbar.context";

const HomePage = () => {
  const { setActiveText } = useContext(NavbarContext);

  useEffect(() => {
    setActiveText("home");
  }, [setActiveText]);
  return (
    <Layout>
      <Container
        maxWidth="md"
        sx={{
          mt: 10,
          mb: 10,
          textAlign: "center",
        }}
      >
        <Button
          variant="contained"
          size="large"
          sx={{
            backgroundColor: "white",
            color: "#9d0b0e",
            px: 4,
            fontWeight: "bold",
            "&:hover": { backgroundColor: "#f1f1f1" },
          }}
          component={Link}
          to={`/register`}
        >
          Register Now
        </Button>
      </Container>
    </Layout>
  );
};

export default HomePage;
