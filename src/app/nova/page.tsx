import NovaCarTop from "./components/NovaCarTop";
import NovaHeroPage from "./components/NovaHeoPage";
import NovaIntelligencePage from "./components/NovaIntelligencePage";
import NovaUsecase from "./components/NovaUsecase";
import NovaIndustrySpecific from "./components/NovaIndustrySpecific";
import NovaConnectedVehicle from "./components/NovaConnectedVehicle";
import NewFooter from "@/src/landing/components/NewFooter";
import Header from "@/src/landing/components/Header";

export default function Page() {
	return (
		<div className="w-full h-full">
			<div className="relative">
        		<NovaHeroPage />
        		<div className="absolute top-0 left-0 w-full">
          			<Header />
        		</div>
      		</div>
			<NovaIntelligencePage />
			<NovaUsecase />
			<NovaIndustrySpecific />
			<NovaConnectedVehicle />
			<NovaCarTop />
			<NewFooter />
		</div>
	)
}
