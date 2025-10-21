import { OutlookEmailProvider } from "./providers/email/implementations/outlook-email-prodiver";
import { env } from "./env";

async function main() {
  while (true) {
    await new Promise((resolve) => setTimeout(resolve, 5000));
    const emailProvider = new OutlookEmailProvider();

    const messages = await emailProvider.fetchAllByFolderId(env.FOLDER_TICKETS);
    if (messages.length === 0) continue;

    const moved = await emailProvider.moveMessageToFolder(
      messages[0].id,
      env.FOLDER_TICKETS_OPENED
    );
    if (!moved) {
      console.error("Failed to move message to folder: ", messages[0].subject);
      continue;
    }

    console.log("Message moved to folder: ", messages[0].subject);
  }
}

main();
