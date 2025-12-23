import Category from "../models/Category";

export const createCategory = async (req: any, res: any) => {
  const category = await Category.create({
    name: req.body.name,
    user: req.user
  });
  res.status(201).json(category);
};

export const getCategories = async (req: any, res: any) => {
  res.json(await Category.find({ user: req.user }));
};

export const deleteCategory = async (req: any, res: any) => {
  await Category.findOneAndDelete({ _id: req.params.id, user: req.user });
  res.status(204).send();
};
