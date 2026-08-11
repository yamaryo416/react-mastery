export const fetchUsers = async () => {
  const res = await fetch("https://dummyjson.com/users");
  if (!res.ok) throw new Error("取得に失敗しました");
  return res.json();
};

export const createUser = async (newUser) => {
  const res = await fetch("https://dummyjson.com/users/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newUser),
  });
  if (!res.ok) throw new Error("登録に失敗しました");
  return res.json();
};
