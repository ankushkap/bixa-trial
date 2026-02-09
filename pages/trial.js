import { useRouter } from "next/router";

export default function Trial() {
  const router = useRouter();
  const { mode, user } = router.query;

  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Bixa Trial Dashboard</h1>
      <p>User: {user}</p>
      {mode === "all" ? (
        <div>
          <h2>All Modes Activated ✅</h2>
          <ul>
            <li>Business Mode</li>
            <li>Teaching Mode</li>
            <li>Image Mode</li>
            <li>Animation Mode</li>
            <li>Admin Command Mode</li>
          </ul>
        </div>
      ) : (
        <p>Trial mode not fully activated.</p>
      )}
    </div>
  );
}
