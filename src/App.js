import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Stack,
} from "@mui/material";

const pages = [
  `💕 A Little Book for You, Navya 💕

These pages are filled with
love 💗 calm 🤍 and gentle reminders ✨
just for you....🎀

These are not only 9 pages,
It's all about your 
9 months journey...🌸🌸🌸

Take a deep breath…
you’ve come so far 🌸✨🌸`,

  `🕰️ For nine months,
you’ve waited with patience 💗

Through changes, emotions, 
and quiet strength 
you kept going 🤍

That patience itself
is truly beautiful ✨`,

  `Growing life is not easy 💗

The tired days 😴
the restless nights 🌙
the moments of discomfort 🤍

All of it matters 💕
and you handled it
with so much courage 🌸`,

  `🤍 You may not always feel strong —
but strength lives in you ✨

In every step 👣
in every moment 🌙
you endured 🌿

Quiet strength
counts the most 🤍`,

  `Some days feel light ✨
Some days feel heavy 🤍

Every feeling is valid 💗

You don’t need to rush.
You don’t need to be perfect.

You are doing enough — always 💕`,

`📖 You’re in the final chapter now ✨

The waiting is almost over 
Each day brings you closer 💫
to a moment your heart
has been preparing for 💗

That alone
is something to smile about 😊🌈🌸`,

  `✨ Something magical
is waiting just around the corner ✨

Not rushed 🌿
Not forced 🤍

Just arriving
at the perfect time 💫💖

Let yourself feel excited 😍
you’ve earned it 💕`,

  ` Navya, you are not alone 💕

You are surrounded by care 🤗
good wishes 🌷
and so much love 💗

Every step you take 👣
is held gently
by support ✨`,
  
  `💖 Nine months of patience 🤍
Nine months of strength 💪
Nine months of love 💗

You did this ✨

And now,
a beautiful new beginning 
is about to start 👶💕🌈

You are doing amazing —
💖 always 💖

`,
`
🎀 This is a small gift card 🎀
 from your 
 Vasu💗
 `,
];

export default function App() {
  const [page, setPage] = useState(0);
  const TOTAL_PAGES = 9;
  const isLastSpecialPage = page === TOTAL_PAGES;

  return (
    <Box
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      sx={{
        background: "linear-gradient(to right, #56c6da, #757ddb, #d265be)",
        px: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 520,
          width: "100%",
          borderRadius: 4,
          boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
          animation: "fadeIn 0.8s ease",
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box
  minHeight={320}
  display="flex"
  alignItems="center"
  justifyContent="center"
>
  {page === 0 ? (
    <Box textAlign="center">
      {/* Highlighted title */}
      <Typography
        sx={{
          fontSize: "1.4rem",
          fontWeight: 600,
          color: "#8c68e7",
          mb: 2,
          fontFamily: "cursive",
          textShadow: "0 0 8px rgba(57, 57, 110, 0.4)",
        }}
      >
        💕 A Little Book for You, Navya 💕
      </Typography>

      {/* Rest of page 1 content */}
      <Typography
        sx={{
          whiteSpace: "pre-line",
          lineHeight: 1.9,
          color: "#272525",
          fontFamily: "cursive",
        }}
      >
        {pages[0].replace(
          "💕 A Little Book for You, Navya 💕\n\n",
          ""
        )}
      </Typography>
    </Box>
  ) : (
    <Typography
      variant="body1"
      align="center"
      sx={{
        whiteSpace: "pre-line",
        lineHeight: 1.9,
        color: "#272525",
        animation: "slideUp 0.6s ease",
        fontFamily: "cursive",
      }}
    >
      {pages[page]}
    </Typography>
  )}
</Box>


          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mt={3}
          >
            <Button
              variant="contained"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
              sx={{
                borderRadius: 5,
                textTransform: "none",
                bgcolor: "#ee95a7",
                "&:hover": { bgcolor: "#e7657f" },
              }}
            >
              ← Back
            </Button>

            {!isLastSpecialPage && (
  <Typography variant="caption" color="#7831d6">
    {page + 1} / {TOTAL_PAGES}
  </Typography>
)}
            <Button
              variant="contained"
              disabled={page === pages.length - 1}
              onClick={() => setPage(page + 1)}
              sx={{
                borderRadius: 5,
                textTransform: "none",
                bgcolor: "#ee95a7",
                "&:hover": { bgcolor: "#e7657f" },
              }}
            >
              Next →
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.98); }
            to { opacity: 1; transform: scale(1); }
          }

          @keyframes slideUp {
            from { opacity: 0; transform: translateY(16px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </Box>
  );
}

