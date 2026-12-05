import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { container } from '$lib/container';

export const GET: RequestHandler = async ({ params }) => {
  const { taskId } = params;
  if (!taskId) {
    return json({ success: false, error: 'Task ID is required' }, { status: 400 });
  }

  const response = await container.taskService.getTask(taskId);
  if (!response.success || !response.data) {
    return json({ success: false, error: response.error || 'Tugas tidak ditemukan' }, { status: 404 });
  }

  return json({
    success: true,
    data: response.data
  });
};
