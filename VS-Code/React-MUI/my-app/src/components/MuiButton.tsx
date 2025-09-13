import { Stack, Button, IconButton, ButtonGroup } from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";

const MuiButton = () => {
  return (
    <Stack spacing={4}>
      <Stack spacing={2} direction={"row"}>
        <Button variant="text" href="https://google.com">
          Text
        </Button>
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
      </Stack>
      <Stack spacing={2} direction={"row"}>
        <Button variant="contained" color="primary">
          Primary
        </Button>
        <Button variant="contained" color="secondary">
          Secondary
        </Button>
        <Button variant="contained" color="warning">
          Warning
        </Button>
        <Button variant="contained" color="success">
          Success
        </Button>
        <Button variant="contained" color="error">
          Error
        </Button>
        <Button variant="contained" color="info">
          Info
        </Button>
      </Stack>
      <Stack display={"block"} spacing={2} direction={"row"}>
        <Button variant="contained" size="small">
          Small
        </Button>
        <Button variant="contained" size="medium">
          Medium
        </Button>
        <Button variant="contained" size="large">
          Large
        </Button>
      </Stack>
      <Stack spacing={2} direction={"row"}>
        <Button
          variant="contained"
          startIcon={<InstagramIcon />}
          disableRipple
          onClick={() => alert("Clicked")}
        >
          Insta
        </Button>
        <Button
          variant="contained"
          endIcon={<InstagramIcon />}
          disableElevation
        >
          Insta
        </Button>
        <IconButton aria-label="Insta" color="primary" size="large">
          <InstagramIcon />
        </IconButton>
      </Stack>
      <Stack direction={"row"}>
        <ButtonGroup variant="contained" size="small" orientation="vertical" color="secondary" aria-label="alignment button group">
          <Button onClick={() => alert("Left Button Clicked")}>Left</Button>
          <Button>Center</Button>
          <Button>Right</Button>
        </ButtonGroup>
      </Stack>
    </Stack>
  );
};

export default MuiButton;
