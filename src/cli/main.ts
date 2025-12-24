interface StartChatOptions {
  model: string;
  memory: boolean;
  verbose: boolean;
}

export const startChat = (options: StartChatOptions) => {
  console.log('Starting chat...');
  console.log(options);
}