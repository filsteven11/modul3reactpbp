import { useEffect, useState } from "react";
import {
  Button,
  Stack,
  TextField,
  Card,
  CardContent,
  Typography,
  Container,
  Avatar,
  Box,
} from "@mui/material";

type Post = {
  id: number;
  title: string;
  body: string;
  author: string;
  username: string;
};

type ApiPost = {
  id: number;
  title: string;
  body: string;
  user?: {
    name: string;
    username: string;
  };
};

type ApiResponse = {
  records: ApiPost[];
};

const stringToColor = (string: string) => {
  let hash = 0;
  for (let i = 0; i < string.length; i++) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }
  return `hsl(${Math.abs(hash) % 360}, 70%, 60%)`;
};

export default function Postlist() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [sortBy, setSortBy] = useState<"author" | "title" | "username" | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function reloadPosts() {
      try {
        const response = await fetch("http://localhost:5173/api/post");
        if (!response.ok) throw new Error("Failed fetch");

        const data: ApiResponse = await response.json();

        const mappedPosts: Post[] = data.records.map((item) => ({
          id: item.id,
          title: item.title,
          body: item.body,
          author: item.user?.name ?? "Unknown",
          username: item.user?.username ?? "Unknown",
        }));

        setPosts(mappedPosts);
      } catch (error) {
        console.error(error);
      }
    }

    reloadPosts();
  }, []);

  const filteredPosts = posts.filter((post) =>
    `${post.title} ${post.body} ${post.author} ${post.username}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (!sortBy) return 0;
    return a[sortBy].localeCompare(b[sortBy]);
  });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        py: 5,
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h4" gutterBottom fontWeight="bold" color="white">
          Post List
        </Typography>

        <Typography variant="subtitle1" mb={3} color="white">
          Total: {sortedPosts.length} Posts
        </Typography>

        <TextField
          fullWidth
          label="Search posts..."
          variant="filled"
          sx={{ mb: 3, backgroundColor: "white", borderRadius: 2 }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Stack direction="row" spacing={2} mb={4} flexWrap="wrap">
          <Button variant="contained" color="success" onClick={() => setSortBy("author")}>
            Sort by Author
          </Button>

          <Button variant="contained" color="warning" onClick={() => setSortBy("title")}>
            Sort by Title
          </Button>

          <Button variant="contained" color="secondary" onClick={() => setSortBy("username")}>
            Sort by Username
          </Button>

          <Button
            variant="outlined"
            sx={{ color: "white", borderColor: "white" }}
            onClick={() => setSortBy(null)}
          >
            Reset Sort
          </Button>
        </Stack>

        {sortedPosts.map((post) => (
          <Card
            key={post.id}
            sx={{
              mb: 3,
              borderRadius: 4,
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 6,
              },
            }}
          >
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar
                  sx={{
                    bgcolor: stringToColor(post.author),
                    width: 50,
                    height: 50,
                    fontWeight: "bold",
                  }}
                >
                  {post.author.charAt(0)}
                </Avatar>

                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    {post.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" mb={1}>
                    {post.body}
                  </Typography>

                  <Typography variant="caption">
                    Author: <b>{post.author}</b> | Username: <b>{post.username}</b>
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Container>
    </Box>
  );
}
