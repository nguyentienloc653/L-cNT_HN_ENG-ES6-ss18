import { useMemo } from "react";

interface User {
  id: number;
  name: string;
  age: number;
}

export default function Ex02() {
  const users = useMemo<User[]>(
    () => [
      { id: 1, name: "A", age: 16 },
      { id: 2, name: "B", age: 20 },
      { id: 3, name: "C", age: 25 },
      { id: 4, name: "D", age: 15 },
    ],
    []
  );

  const adults = useMemo(() => {
    return users.filter((user) => user.age > 18);
  }, [users]);

  return (
    <div>
      <h2>Người dùng trên 18 tuổi</h2>
      <ul>
        {adults.map((user) => (
          <li key={user.id}>
            {user.name} - {user.age}
          </li>
        ))}
      </ul>
    </div>
  );
}
