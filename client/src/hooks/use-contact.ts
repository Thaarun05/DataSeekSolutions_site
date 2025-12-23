import { useMutation } from "@tanstack/react-query";
import { api, type InsertContactMessage } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useSubmitContact() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      // In a real app, this would hit the API endpoint
      // For this requirement: "Action: On submit, prevent default and log form data to console. Show success toast. No API call needed."
      
      console.log("Form Submitted:", data);
      
      // Simulating network delay for better UX
      await new Promise(resolve => setTimeout(resolve, 800));
      
      return { success: true };
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thank you for contacting DataSeek Solutions. We will get back to you shortly.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  });
}
