import { Command } from "commander";
import { startChat } from "./cli/main";
import { initMemory } from "./memory/init";

const program = new Command(); // Application entry point

program
  .name('elliot')
  .description('🤖 Elliot - AI coding assistant for the terminal')
  .version('0.1.0');


program
  .command('chat', { isDefault: true })
  // ☝️ isDefault: true = comando por defecto
  // Ejecutar "elliot" sin argumentos ejecuta "chat"
  .option('-m, --model <model>', 'Model to use for the chat')
  .option('--no-memory', 'Disable memory')
  .option('--verbose', 'Enable verbose output')
  .action(startChat)

program
  .command('init')
  .option('--force', 'Force overwrite existing memory file')
  .action(initMemory)

// Parsear argumentos de la línea de comandos
program.parse();
