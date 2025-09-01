import { NextResponse } from "next/server";
import dbConnect from "@utils/dbConnect";
import User from "@/models/user";
import bcrypt from "bcrypt";

export async function POST(req) {
  await dbConnect();

  const { name, email, phone, password } = await req.json();

  try {
    const user = await new User({
      name,
      email,
      phone,
      password: await bcrypt.hash(password, 10),
    }).save();

    console.log("user created successfully", user);

    return NextResponse.json(
      { msg: "register successfully" },
      {
        status: 200,
        headers: {
          "Access-Control-Allow-Origin": "*", // allow any origin
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { err: error.message },
      {
        status: 500,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      }
    );
  }
}

// Handle OPTIONS preflight requests
export async function OPTIONS() {
  return NextResponse.json(
    {},
    {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    }
  );
}
