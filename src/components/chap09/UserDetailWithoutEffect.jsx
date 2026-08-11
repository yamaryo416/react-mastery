import React, { Suspense } from "react";
import { Await, Navigate, useLoaderData, useNavigate } from "react-router";

export const UserDetailWithoutEffect = () => {
  const { userPromise } = useLoaderData();
  const navigate = useNavigate();

  return (
    <Suspense fallback={<p>読み込み中...</p>}>
      <Await
        resolve={userPromise}
        children={(resolvedUser) => (
          <>
            <h3 className="text-lg font-bold">
              {resolvedUser.firstName} {resolvedUser.lastName}
            </h3>
            <button
              onClick={() => {
                // 実際はユーザーを更新する処理
                navigate("/users");
              }}
            >
              更新
            </button>
          </>
        )}
        errorElement={<Navigate to="/users" />}
      />
    </Suspense>
  );
};
