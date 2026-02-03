import sendMail from "@/app/lib/sendMail";

export async function POST(request) {
  try {
    let body = await request.json();

    console.log("form data ===> ", body);

    await sendMail(body);

    return Response.json({ success: true });
  } catch (error) {
    console.log("seercer", error);
    throw error;
  }
}
