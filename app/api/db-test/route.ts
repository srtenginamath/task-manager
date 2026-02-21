/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { connect } from "@/config/dbConfig";
import { NextRequest, NextResponse } from "next/server";
connect();

export async function POST() {
  try {
    console.log("db connection test");
  } catch (error: any) {
    console.log("db connection test failed");
  }
}
