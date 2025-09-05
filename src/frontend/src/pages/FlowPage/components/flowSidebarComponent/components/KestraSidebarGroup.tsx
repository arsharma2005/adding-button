import { memo } from "react";  
import {  
  SidebarGroup,  
  SidebarGroupContent,  
  SidebarGroupLabel,  
  SidebarMenu,  
} from "@/components/ui/sidebar";  
import { ENABLE_NEW_SIDEBAR } from "@/customization/feature-flags";  
import { SearchConfigTrigger } from "./searchConfigTrigger";  
import { APIClassType } from "@/types/api";
  
export interface KestraSidebarGroupProps {  
  kestraComponents: APIClassType[],
  kestraPlugins: any[];  
  nodeColors: any;  
  onDragStart: (event: any, data: any) => void;  
  openCategories: string[];  
  setOpenCategories: (categories: string[]) => void;  
  search: string;  
  showConfig: boolean;  
  setShowConfig: (show: boolean) => void;  
}  
  
export const KestraSidebarGroup = memo(function KestraSidebarGroup({  
  kestraPlugins,  
  nodeColors,  
  onDragStart,  
  openCategories,  
  setOpenCategories,  
  search,  
  showConfig,  
  setShowConfig,  
}: KestraSidebarGroupProps) {  
  return (  
    <SidebarGroup className="p-3">  
      {ENABLE_NEW_SIDEBAR && (  
        <SidebarGroupLabel className="cursor-default flex items-center justify-between">  
          <span>Kestra Plugins</span>  
          <SearchConfigTrigger  
            showConfig={showConfig}  
            setShowConfig={setShowConfig}  
          />  
        </SidebarGroupLabel>  
      )}  
      <SidebarGroupContent>  
        <SidebarMenu>  
          {/* Add your Kestra plugin items here */}  
          {kestraPlugins.map((plugin) => (  
            <div key={plugin.id}>  
              {/* Implement plugin item component */}  
            </div>  
          ))}  
        </SidebarMenu>  
      </SidebarGroupContent>  
    </SidebarGroup>  
  );  
});