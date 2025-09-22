"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Button,
  Checkbox,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui";
import { Category } from "@/types";
import { handleKeyDown } from "@/lib/utils";
import { useFilter } from "@/lib/hooks";

export interface CategoryBoxProps {
  categoryList: Category[];
}

type FormValues = {
  categoryList: Category["id"][];
};

export const CategoryForm = ({ categoryList }: CategoryBoxProps) => {
  const filterService = useFilter();
  const [open, isOpen] = useState(true);
  const [expandedList, isListExpanded] = useState(false);
  const toggleOpenState = () => {
    if (open) {
      isListExpanded(false);
    }
    isOpen((prev) => !prev);
  };

  const toggleExpandList = () => isListExpanded((prev) => !prev);
  const form = useForm<FormValues>({
    defaultValues: {
      categoryList: [],
    },
  });

  useEffect(() => {
    form.setValue("categoryList", filterService.filters.categoryList || []);
  }, [filterService.filters.categoryList, form]);

  const submit = (values: FormValues) =>
    filterService.changeFilters((prev) => {
      // console.log(prev, values);
      return {
        categoryList: values.categoryList,
      };
    });

  const handleReset = () => {
    submit({ categoryList: [] });
    form.reset({
      categoryList: [],
    });
  };
  const toExpandListCount = 7;

  return (
    <Form {...form}>
      <form
        className="rounded-md border-1 border-gray-300 w-full p-3 pb-5"
        onSubmit={form.handleSubmit(submit)}
        aria-expanded={open}
      >
        <FormField
          control={form.control}
          name="categoryList"
          render={() => (
            <FormItem>
              <button
                type="button"
                className="flex justify-between items-center gap-2 cursor-pointer w-full"
                tabIndex={0}
                onClick={toggleOpenState}
              >
                <h5 className="text-main font-semibold text-xl">Categorias</h5>
                {open ? (
                  <ChevronUp fontSize={16} />
                ) : (
                  <ChevronDown fontSize={16} />
                )}
              </button>

              {open && (
                <div className="flex flex-col gap-3 my-3">
                  {categoryList.length > 0 ? (
                    (expandedList
                      ? categoryList
                      : categoryList.slice(0, toExpandListCount)
                    ).map((category) => (
                      <FormField
                        key={category.id}
                        control={form.control}
                        name="categoryList"
                        render={({ field }) => {
                          const checked =
                            field.value?.includes(category.id) ?? false;

                          const toggleCheck = () => {
                            return !checked
                              ? field.onChange([...field.value, category.id])
                              : field.onChange(
                                  field.value?.filter(
                                    (value: Category["id"]) =>
                                      value !== category.id
                                  )
                                );
                          };

                          return (
                            <FormItem
                              tabIndex={0}
                              role="button"
                              key={category.id}
                              className="flex gap-5 items-center cursor-pointer"
                              onKeyDown={(e) => handleKeyDown(e, toggleCheck)}
                            >
                              <FormControl>
                                <Checkbox
                                  tabIndex={-1}
                                  checked={
                                    field.value?.includes(category.id) ?? false
                                  }
                                  onCheckedChange={toggleCheck}
                                />
                              </FormControl>
                              <FormLabel className="text-sm font-normal flex-1 cursor-pointer">
                                {category.name}
                                {/* <span className="ml-auto pl-2">
                                  ({category.id})
                                </span> */}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))
                  ) : (
                    <span className="font-semibold text-center p-3">
                      Nenhum item encontrado!
                    </span>
                  )}
                </div>
              )}
            </FormItem>
          )}
        />

        {open && categoryList.length > toExpandListCount && (
          <button
            className="text-main font-normal underline underline-offset-3 cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              toggleExpandList();
            }}
          >
            Ver {expandedList ? "menos" : "mais"}
          </button>
        )}

        {open && (
          <div className="mt-3 flex flex-col gap-2">
            <Button type="submit">Aplicar</Button>
            <Button
              className=" w-full hover:bg-main/90 hover:cursor-pointer"
              type="button"
              onClick={handleReset}
            >
              Limpar
            </Button>
          </div>
        )}
      </form>
    </Form>
  );
};
