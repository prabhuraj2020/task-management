import Task from "../models/Task";

export const createTask = async (req: any, res: any) => {
  const task = await Task.create({ ...req.body, user: req.user });
  res.status(201).json(task);
};

export const getTasks = async (req: any, res: any) => {
  const tasks = await Task.find({ user: req.user });
  res.json(tasks);
};

export const updateTask = async (req: any, res: any) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user },
    req.body,
    { new: true }
  );
  res.json(task);
};

export const deleteTask = async (req: any, res: any) => {
  await Task.findOneAndDelete({ _id: req.params.id, user: req.user });
  res.status(204).send();
};
