import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
  type SlideProps,
} from "@mui/material";
import logoImg from "../../../assets/images/logo-mark.webp";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import CloseIcon from "@mui/icons-material/Close";
import BedtimeOutlinedIcon from "@mui/icons-material/BedtimeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { changeTheme } from "../../theme/themeSlice";
import { changeLanguage } from "../../language/languageSlice";
import { useNavigate } from "react-router-dom";
const navItemsEN = [
  { label: "Home", path: "/" },
  { label: "Solutions", path: "./solutions" },
  { label: "How We Work", path: "/HowWeWork" },
  { label: "About", path: "/about" },
  { label: "Contact us", path: "/contactUs" },
];
const navItemsAR = [
  { label: "الرئيسية", path: "/" },
  { label: "الحلول", path: "./solutions" },
  { label: "كيف نعمل", path: "/HowWeWork" },
  { label: "حولنا", path: "/about" },
  { label: "تواصل معنا", path: "/contactUs" },
];

function NaviagtionBar() {
  // Inside NaviagtionBar:
  const muiTheme = useTheme();
  const isDesktop = useMediaQuery(muiTheme.breakpoints.up("lg"));
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const language = useSelector((state: RootState) => state.language.value);
  const theme = useSelector((state: RootState) => state.theme.value);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  // If resized up to desktop while open, close it cleanly:
  if (isDesktop && mobileOpen) {
    setMobileOpen(false);
  }
  const drawer = (
    <Box>
      <Toolbar>
        <List>
          {language === "EN"
            ? navItemsEN.map((navItem) => (
                <ListItem key={navItem.label}>
                  <ListItemButton
                    onClick={() => setMobileOpen(false)}
                    component={NavLink}
                    to={navItem.path}
                    end={navItem.path === "/"}
                    sx={{
                      position: "relative",
                      "&.active": {
                        color: "secondary.main",
                        // Vertical bar on the left edge of the drawer item
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          left: 0,
                          top: "10%",
                          height: "80%",
                          width: "3px",
                          borderRadius: "0 4px 4px 0",
                          bgcolor: "secondary.main",
                        },
                        // Target the text wrapper directly
                        "& .tab-label::after": {
                          content: '""',
                          position: "absolute",
                          bottom: "-6px" /* Distance below the text */,
                          left: "50%",
                          transform:
                            "translateX(-50%)" /* Centers exactly under the word */,
                          width: "1.1rem",
                          height: "0.25rem",
                          borderRadius: "9999px",
                          bgcolor: "secondary.main",
                        },
                      },
                    }}
                  >
                    <Box
                      className="tab-label"
                      component="span"
                      sx={{ position: "relative", display: "inline-flex" }}
                    >
                      {navItem.label}
                    </Box>
                  </ListItemButton>
                </ListItem>
              ))
            : navItemsAR.map((navItem) => (
                <ListItem key={navItem.label}>
                  <ListItemButton
                    onClick={() => setMobileOpen(false)}
                    component={NavLink}
                    to={navItem.path}
                    end={navItem.path === "/"}
                    sx={{
                      "&.active": {
                        color: "secondary.main",
                        // Vertical bar on the left edge of the drawer item
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          right: 0,
                          top: "10%",
                          height: "80%",
                          width: "3px",
                          borderRadius: "0 4px 4px 0",
                          bgcolor: "secondary.main",
                        },
                        // Target the text wrapper directly
                        "& .tab-label::after": {
                          content: '""',
                          position: "absolute",
                          bottom: "-6px" /* Distance below the text */,
                          left: "50%",
                          transform:
                            "translateX(-50%)" /* Centers exactly under the word */,
                          width: "1.1rem",
                          height: "0.25rem",
                          borderRadius: "9999px",
                          bgcolor: "secondary.main",
                        },
                      },
                    }}
                  >
                    <Box
                      className="tab-label"
                      component="span"
                      sx={{ position: "relative", display: "inline-flex" }}
                    >
                      {navItem.label}
                    </Box>
                  </ListItemButton>
                </ListItem>
              ))}
        </List>
      </Toolbar>
    </Box>
  );
  return (
    <AppBar
      position="static"
      sx={{ backgroundColor: "background.paper" }}
      id="app-bar"
    >
      <Toolbar
        sx={{ width: { xs: "100%", lg: "80%" }, mr: "auto", ml: "auto" }}
      >
        {/* Large ViewPort: */}
        {/* The logo: */}
        <Box sx={{ display: { xs: "none", lg: "flex", flexGrow: "1" } }}>
          <img src={logoImg} width="32px" height="32px" />
          <Typography variant="h5" sx={{ fontWeight: "bold", ml: "0.5rem" }}>
            INTELLIFY
          </Typography>
        </Box>
        {/* Buttons: */}
        <Box sx={{ display: { xs: "none", lg: "flex", flexGrow: "1" } }}>
          {language == "EN"
            ? navItemsEN.map((item: { label: string; path: string }) => (
                <Button
                  variant="text"
                  component={NavLink}
                  to={item.path}
                  end={item.path === "/"}
                  key={item.path}
                  sx={{
                    mr: 1,
                    "&.active": {
                      fontWeight: "bold",
                      borderBottom: "3px solid",
                      borderColor: "primary.main",
                      color:
                        theme === "light" ? "primary.main" : "text.primary",
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))
            : navItemsAR.map((item: { label: string; path: string }) => (
                <Button
                  variant="text"
                  component={NavLink}
                  to={item.path}
                  end={item.path === "/"}
                  key={item.path}
                  sx={{
                    mr: 1,
                    "&.active": {
                      fontWeight: "bold",
                      borderBottom: "3px solid",
                      borderColor: "primary.main",
                      color:
                        theme === "light" ? "primary.main" : "text.primary",
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
        </Box>
        {/* Small viewPort: */}
        {/* IconButton: */}
        <Box sx={{ display: { xs: "flex", lg: "none" }, flexGrow: "1" }}>
          <IconButton
            onClick={() => {
              setMobileOpen(true);
            }}
          >
            <MenuIcon />
          </IconButton>
        </Box>
        <Drawer
          variant="temporary"
          anchor={language === "AR" ? "right" : "left"}
          open={mobileOpen}
          onClose={() => {
            setMobileOpen(false);
          }}
          slotProps={{
            transition: {
              // If "left" still slides from the far side, flip it to "right"
              direction: language === "AR" ? "left" : "right",
            } as SlideProps,
          }}
          sx={{
            display: { xs: "flex", lg: "none" },
            "& .MuiDrawer-paper": {
              width: { xs: "72vw", sm: "25rem" },
              maxWidth: "360",
              boxSizing: "border-box",
            },
          }}
        >
          <Stack sx={{ height: "100%", py: 1, rowGap: "1rem" }}>
            {/* The Drawer Header: */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                py: "1rem",
                width: "80%",
                mx: "auto",
              }}
            >
              {/* Close Icon: */}
              <Box>
                <IconButton
                  size="small"
                  onClick={() => {
                    setMobileOpen(false);
                  }}
                  sx={{
                    color: "text.primary",
                    borderRadius: "8px",
                    p: 0.8,
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>

              {/* Brand Logo & Name */}
              <Box sx={{ flexGrow: "1", textAlign: "center" }}>
                <Typography
                  variant="h4"
                  sx={{
                    flexGrow: "1",
                  }}
                >
                  INTELLIFY
                </Typography>
              </Box>
            </Box>
            <Box sx={{ flexGrow: "1" }}> {drawer}</Box>
            <Box>
              <Divider />
              <Grid container>
                {/* Theme control Small viewport: */}
                <Grid size={6}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <IconButton
                      size="small"
                      onClick={() => {
                        dispatch(changeTheme());
                        setMobileOpen(false);
                      }}
                    >
                      {theme === "dark" ? (
                        <LightModeOutlinedIcon
                          fontSize="small"
                          sx={{ color: "text.primary" }}
                        />
                      ) : (
                        <BedtimeOutlinedIcon
                          sx={{ color: "text.primary" }}
                          fontSize="small"
                        />
                      )}
                    </IconButton>
                  </Box>
                </Grid>
                {/* Language control Small control: */}
                <Grid size={6}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <Button
                      variant="text"
                      size="small"
                      onClick={() => {
                        dispatch(changeLanguage());
                        setMobileOpen(false);
                      }}
                    >
                      <Typography variant="overline">
                        {language === "EN" ? "AR" : "EN"}
                      </Typography>
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Stack>
        </Drawer>
        {/* The logo: */}
        <Box sx={{ display: { xs: "flex", lg: "none" }, flexGrow: "1" }}>
          <img src={logoImg} width="32px" height="32px" />
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            INTELLIFY
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            columnGap: "1rem",
          }}
        >
          {/* Theme & Language control Large ViewPort: */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              columnGap: "0.5rem",
            }}
          >
            {/* Theme Control: */}
            <Box>
              <IconButton
                size="small"
                onClick={() => {
                  dispatch(changeTheme());
                }}
                sx={{
                  width: "1.8rem",
                  height: "1.8rem",
                }}
              >
                {theme === "dark" ? (
                  <LightModeOutlinedIcon fontSize="small" />
                ) : (
                  <BedtimeOutlinedIcon
                    sx={{ color: "gray" }}
                    fontSize="small"
                  />
                )}
              </IconButton>
            </Box>
            {/* Language control: */}
            <Box>
              <IconButton
                size="small"
                onClick={() => {
                  dispatch(changeLanguage());
                }}
                sx={{
                  width: "1.8rem",
                  height: "1.8rem",
                }}
              >
                <Typography variant="overline">
                  {language === "EN" ? "AR" : "EN"}
                </Typography>
              </IconButton>
            </Box>
          </Box>
          {/* Start Button (Both viewPorts): */}
          <Button
            variant="contained"
            size="small"
            color="primary"
            onClick={() => {
              navigate("/contactUs");
            }}
            sx={{ display: location.pathname === "/contactUs" ? "none" : "" }}
          >
            {language === "EN" ? "Start project" : "ابدء مشروعك"}
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
export default NaviagtionBar;
