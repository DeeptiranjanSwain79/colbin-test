import { useContext, useEffect, useState, type FormEvent } from "react";
import AuthLayout from "../../components/wrappers/AuthLayout";
import NavbarContext from "../../contexts/Navbar.context";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  TextField,
  Typography,
} from "@mui/material";
import {
  grayText,
  red,
  white1,
  whiteBg,
  yellow1,
  yellow2,
} from "../../utils/themes";
import { IoIosLogOut } from "react-icons/io";
import { MdEmail, MdPhone, MdVerifiedUser } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
import AuthContext, { type AuthContextType } from "../../contexts/Auth.context";
import { updateProfile } from "../../api/user.api";
import toast from "react-hot-toast";

const DashboradPage = () => {
  const { setAuthSidebarActiveText } = useContext(NavbarContext);
  const { user, logout } = useContext(AuthContext) as AuthContextType;
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const borderless = {
    backgroundColor: whiteBg,
    borderRadius: 2,
    "& .MuiOutlinedInput-root": {
      "& fieldset": { border: "none" },
      "&:hover fieldset": { border: "none" },
      "&.Mui-focused fieldset": { border: "none" },
    },
    "& input::placeholder, & textarea::placeholder": {
      color: grayText,
      opacity: 1,
    },
  };

  useEffect(() => {
    setAuthSidebarActiveText("dashboard");
  }, [navigate, setAuthSidebarActiveText]);

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName);
      setLastName(user.lastName);
      setPhoneNumber(user.phone);
    } else {
      navigate("/login");
    }
  }, [navigate, user]);

  const handleUpdate = async (e: FormEvent) => {
    try {
      e.preventDefault();
      setLoading(true);

      const result = await updateProfile({
        firstName,
        lastName,
        phone: phoneNumber,
      });
      if (result) {
        toast.success("Successfully updated!");
        window.location.reload();
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(error?.response?.data?.error || error.message);
      console.error("Registration error:", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthLayout>
      <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
        <Card
          sx={{
            width: { xs: "100%", md: "60%" },
            borderRadius: 4,
            boxShadow: 4,
          }}
        >
          <CardContent>
            {/* Header with Avatar */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
              <Avatar sx={{ bgcolor: red, width: 64, height: 64 }}>
                <FaUserCircle size={40} />
              </Avatar>
              <Box>
                <Typography variant="h5" fontWeight="bold">
                  {user.firstName} {user.lastName}
                </Typography>
              </Box>
            </Box>

            {/* Info Grid using Box */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
                mb: 2,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <MdEmail color={red} />
                <Typography>{user.email}</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <MdPhone color={red} />
                <Typography>{user.phone}</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <MdVerifiedUser color={"green"} />
                <Typography>Verified User</Typography>
              </Box>
            </Box>

            {/* Logout Button */}
            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4 }}>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: red,
                  px: 4,
                  color: white1,
                  ":hover": { backgroundColor: red },
                }}
                startIcon={<IoIosLogOut color={white1} size={18} />}
                onClick={logout}
              >
                Log out
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>
      <Divider sx={{ my: 4 }} />

      <Container maxWidth="lg">
        <Typography
          variant="h4"
          color="primary"
          fontWeight="bold"
          mb={4}
          textAlign="center"
        >
          Update Profile
        </Typography>
        <Box
          component="form"
          noValidate
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          }}
        >
          <TextField
            placeholder="First name"
            variant="outlined"
            sx={borderless}
            fullWidth
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <TextField
            placeholder="Last name"
            variant="outlined"
            sx={borderless}
            fullWidth
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          <TextField
            placeholder="Email"
            variant="outlined"
            sx={{ ...borderless, gridColumn: { sm: "1 / -1" } }}
            fullWidth
            value={user.email}
            disabled
          />
          <TextField
            placeholder="Phone number"
            variant="outlined"
            fullWidth
            sx={{ ...borderless, gridColumn: { sm: "1 / -1" } }}
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </Box>

        <Button
          fullWidth
          variant="contained"
          loading={loading}
          onClick={handleUpdate}
          size="small"
          sx={{
            mt: 3,
            backgroundColor: yellow1,
            "&:hover": { backgroundColor: yellow2 },
            textTransform: "none",
            fontWeight: "bold",
            borderRadius: 2,
          }}
        >
          Submit
        </Button>
      </Container>
    </AuthLayout>
  );
};

export default DashboradPage;
