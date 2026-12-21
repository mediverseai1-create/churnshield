import { createClient } from "@/lib/supabase/server";

export default async function Settings() {
  const { data: { user } } = await (await createClient()).auth.getUser();
  return (
    <>
      <h1 className="text-3xl font-bold">Settings</h1>
      <dl className="mt-6 rounded-2xl bg-white p-6 shadow"><dt className="text-sm text-slate-500">Email</dt><dd className="font-medium">{user?.email}</dd></dl>
    </>
  );
}
