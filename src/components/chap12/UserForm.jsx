import { Controller, useFieldArray, useForm } from "react-hook-form";
import { CustomInput } from "./CustomInput";

export const UserForm = () => {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      age: 0,
      bio: "",
      role: "",
      gender: "",
      hobbies: [],
      contacts: [{ type: "email", value: "" }],
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

  const onSubmit = async (data) => {
    // apiを叩いてユーザーを作成する処理
    await new Promise((resolve) => setTimeout(resolve, 3000));
    console.log(data);
    console.log(typeof data.age);
  };

  console.log("UserForm Rendering");

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>名前</label>
        <Controller
          name="name"
          control={control}
          rules={{
            required: "名前は必須です",
          }}
          render={({ field }) => (
            <CustomInput value={field.value} onChange={field.onChange} />
          )}
        />
        {/* <input
          className="border"
          {...register("name", {
            required: "名前は必須です",
          })}
        /> */}
        {errors.name && <p>{errors.name.message}</p>}
      </div>
      <div>
        <label>年齢</label>
        <input
          type="number"
          className="border"
          {...register("age", {
            valueAsNumber: true,
            min: {
              value: 0,
              message: "0以上を入力してください",
            },
            max: {
              value: 100,
              message: "100以下を入力してください",
            },
          })}
        />
        {errors.age && <p>{errors.age.message}</p>}
      </div>
      <div>
        <label>自己紹介</label>
        <textarea
          className="border"
          {...register("bio", {
            required: "自己紹介は必須です",
            maxLength: {
              value: 200,
              message: "200文字以内で入力してください",
            },
          })}
        />
        {errors.bio && <p>{errors.bio.message}</p>}
      </div>
      <div>
        <label>役割</label>
        <select
          className="border"
          {...register("role", {
            required: "役割を選択してください",
          })}
        >
          <option value="">選択してください</option>
          <option value="admin">管理者</option>
          <option value="editor">編集者</option>
          <option value="viewer">閲覧者</option>
        </select>
        {errors.role && <p>{errors.role.message}</p>}
      </div>
      <div>
        <label>性別</label>
        <label>
          <input
            type="radio"
            value="male"
            {...register("gender", {
              required: "性別を選択してください",
            })}
          />
          男性
        </label>
        <label>
          <input
            type="radio"
            value="female"
            {...register("gender", {
              required: "性別を選択してください",
            })}
          />
          女性
        </label>
        {errors.gender && <p>{errors.gender.message}</p>}
      </div>
      <div>
        <label>趣味</label>
        <label>
          <input type="checkbox" value="reading" {...register("hobbies")} />
          読書
        </label>
        <label>
          <input type="checkbox" value="music" {...register("hobbies")} />
          音楽
        </label>
        <label>
          <input type="checkbox" value="sports" {...register("hobbies")} />
          スポーツ
        </label>
      </div>
      {fields.map((field, index) => (
        <div key={field.id}>
          <select {...register(`contacts.${index}.type`)}>
            <option value="email">email</option>
            <option value="phone">phone</option>
          </select>

          <input {...register(`contacts.${index}.value`)} className="border" />

          <button onClick={() => remove(index)}>削除</button>
        </div>
      ))}
      <button onClick={() => append({ type: "phone", value: "" })}>追加</button>
      <button type="submit">{isSubmitting ? "送信中..." : "送信"}</button>
    </form>
  );
};
