import { writeFile, access, constants } from 'fs/promises';
import path, { join } from 'path';
import { memoryTemplate } from './template';

interface InitMemoryOptions {
  force: boolean;
}

export const initMemory = async (options: InitMemoryOptions) => {
  console.log('Initializing memory...');
  const memoryPath = join(process.cwd(), 'ELLIOT.md');

  try {
    // verify if the memory file exists
    await access(memoryPath, constants.F_OK)

    if (!options.force) {
      // ☝️ Si NO tiene --force, mostrar error y salir
      throw new Error('ELLIOT.md already exists. Use --force to overwrite.');
    }

    console.warn('⚠️  Overwriting existing ELLIOT.md');

  } catch (error: any) {

    // ☝️ Si access() lanza error, verificar qué tipo de error es

    if (error.code !== 'ENOENT') {
      // ☝️ ENOENT = "Error NO ENTry" = archivo no existe
      // Si es OTRO error (permisos, etc), lanzarlo
      throw error;
    }

  }

  await writeFile(memoryPath, memoryTemplate, 'utf-8');
  // ☝️ await porque es async
  console.log('ELLIOT.md created successfully.');
}